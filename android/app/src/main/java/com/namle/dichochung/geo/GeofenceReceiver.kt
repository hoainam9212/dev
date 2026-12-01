package com.namle.dichochung.geo

import android.annotation.SuppressLint
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.location.Location
import com.google.android.gms.location.CurrentLocationRequest
import com.google.android.gms.location.Geofence
import com.google.android.gms.location.GeofencingEvent
import com.google.android.gms.location.LocationServices
import com.google.android.gms.location.Priority
import com.google.firebase.firestore.Source
import com.namle.dichochung.data.EntryState
import com.namle.dichochung.data.FirebaseModule
import com.namle.dichochung.notify.ArrivalNotifier
import com.namle.dichochung.stores.Geo
import com.namle.dichochung.stores.Store
import kotlinx.coroutines.async
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import kotlinx.coroutines.tasks.await
import kotlinx.coroutines.withTimeoutOrNull

/**
 * Vào vòng siêu thị: đặt [CurrentStore]. Ở trong vòng [ArrivalPolicy.LOITER_MS] (DWELL): đếm món chưa mua và báo
 * nếu [ArrivalPolicy.shouldNotify] và một điểm GPS mới xác nhận đang ở đúng siêu thị ([ArrivalPolicy.confirmsPresence]).
 * Ra vòng: xoá [CurrentStore].
 */
class GeofenceReceiver : BroadcastReceiver() {

    override fun onReceive(context: Context, intent: Intent) {
        val event = GeofencingEvent.fromIntent(intent) ?: return
        if (event.hasError()) return
        val ids = event.triggeringGeofences?.map { it.requestId }.orEmpty()
        if (ids.isEmpty()) return
        val app = context.applicationContext

        val transition = event.geofenceTransition
        if (transition == Geofence.GEOFENCE_TRANSITION_EXIT) {
            CurrentStore.exit(app, ids)
            return
        }
        val geo = GeofenceStore(app)
        val triggered = geo.stores.filter { it.id in ids }.ifEmpty { return }
        val loc = event.triggeringLocation
        val store = if (loc == null) triggered.first() else ArrivalPolicy.nearest(triggered, loc.latitude, loc.longitude)
        when (transition) {
            // Vào vòng: chỉ ghi nhớ siêu thị (nhãn "Hết ở <tên>"); có thể chỉ là đi ngang.
            Geofence.GEOFENCE_TRANSITION_ENTER -> CurrentStore.enter(app, store.id, store.name)
            // Ở trong vòng [ArrivalPolicy.LOITER_MS] → đang đi chợ thật: báo.
            Geofence.GEOFENCE_TRANSITION_DWELL -> {
                CurrentStore.enter(app, store.id, store.name)
                val pending = goAsync()
                scope.launch {
                    try {
                        val fix = async { freshLocation(app) }
                        val need = needCount(app)
                        val now = System.currentTimeMillis()
                        val here = fix.await()?.let { confirmedStore(triggered, it) }
                        if (here != null && need != null &&
                            ArrivalPolicy.shouldNotify(here.id, now, geo.lastNotified, need)
                        ) {
                            CurrentStore.enter(app, here.id, here.name)
                            ArrivalNotifier.show(app, here, need)
                            geo.lastNotified = geo.lastNotified + (here.id to now)
                        }
                        // Danh sách đã hết món mà máy chưa biết (lỡ tin "đi chợ xong") → gỡ theo dõi luôn.
                        if (need == 0) GeofenceManager(app).arm(false)
                    } finally {
                        pending.finish()
                    }
                }
            }
        }
    }

    /** Siêu thị gần điểm GPS mới nhất, nếu điểm đó thật sự nằm trong siêu thị; không thì null (không báo). */
    private fun confirmedStore(triggered: List<Store>, fix: Location): Store? {
        val nearest = ArrivalPolicy.nearest(triggered, fix.latitude, fix.longitude)
        val d = Geo.distanceM(fix.latitude, fix.longitude, nearest.lat, nearest.lng)
        return nearest.takeIf { ArrivalPolicy.confirmsPresence(d, if (fix.hasAccuracy()) fix.accuracy else Float.MAX_VALUE) }
    }

    /** Một điểm vị trí chính xác cao (≤ 30 s tuổi); không lấy được trong [FIX_TIMEOUT_MS] → null. */
    @SuppressLint("MissingPermission") // Geofence chỉ được đăng ký khi đã có vị trí chính xác + "Luôn cho phép".
    private suspend fun freshLocation(context: Context): Location? {
        val request = CurrentLocationRequest.Builder()
            .setPriority(Priority.PRIORITY_HIGH_ACCURACY)
            .setMaxUpdateAgeMillis(FIX_MAX_AGE_MS)
            .setDurationMillis(FIX_TIMEOUT_MS)
            .build()
        val client = LocationServices.getFusedLocationProviderClient(context)
        return withTimeoutOrNull(FIX_TIMEOUT_MS) {
            runCatching { client.getCurrentLocation(request, null).await() }.getOrNull()
        }
    }

    /**
     * Số món chưa nhặt (hết hàng vẫn tính). Hỏi server trước (cache có thể cũ: người nhà đã mua xong lúc app đóng),
     * mất mạng mới dùng cache; không đọc được → null (không báo bừa).
     */
    private suspend fun needCount(context: Context): Int? {
        val homeId = context.getSharedPreferences("home", Context.MODE_PRIVATE).getString("homeId", null) ?: return null
        val list = FirebaseModule.db.collection("homes").document(homeId).collection("list")
        val snap = withTimeoutOrNull(SERVER_TIMEOUT_MS) { runCatching { list.get(Source.SERVER).await() }.getOrNull() }
            ?: runCatching { list.get(Source.CACHE).await() }.getOrNull()
            ?: return null
        return snap.documents.count { EntryState.fromKey(it.getString("state")) != EntryState.PICKED }
    }

    private companion object {
        val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

        /** goAsync cho khoảng 10 s; chừa thời gian để hiện thông báo. */
        const val SERVER_TIMEOUT_MS = 7_000L

        /** Lấy điểm GPS song song với hỏi server, cùng nằm trong ~10 s của goAsync. */
        const val FIX_TIMEOUT_MS = 7_000L
        const val FIX_MAX_AGE_MS = 30_000L
    }
}
