import { queryOptions } from '@tanstack/react-query';
import { getFarmData } from './farm.functions';
import { applyQueue, currentUserId, isNetworkError, readCache, readQueue, saveCache } from './offline-queue';

async function loadFarm() {
  const uid = typeof window === 'undefined' ? null : await currentUserId();
  try {
    const data = await getFarmData();
    if (uid) saveCache(uid, data);
    return uid ? applyQueue(data, readQueue(uid)) : data;
  } catch (e) {
    const cached = uid && isNetworkError(e) ? readCache(uid) : null;
    if (!cached || !uid) throw e;
    return applyQueue(cached, readQueue(uid));
  }
}

export const farmQueryOptions = queryOptions({ queryKey: ['private-farm-records'], queryFn: loadFarm, staleTime: 0, networkMode: 'always' });
