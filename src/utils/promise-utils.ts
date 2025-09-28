export function promiseResultOject<T>(promise: PromiseSettledResult<T>): T {
    return (promise.status === "fulfilled" ? promise.value : ({} as T)) || ({} as T);
}

export function promiseResultArray<T>(promise: PromiseSettledResult<T[]>, random: boolean = false, limit: number = -1): T[] {
    let res = (promise.status === "fulfilled" ? promise.value : ([] as T[])) || ([] as T[]);
    if (random) {
        res = res?.sort((a, b) => 0.5 - Math.random()) || ([] as T[]);
    }
    if (limit > 0) {
        res = res?.slice(0, limit) || ([] as T[]);
    }
    return res;
}
