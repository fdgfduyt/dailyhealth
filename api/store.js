import { punchApi } from './punchApi.js'
import axios from '../vendor/axios.min.js'

const RESOURCES = {
    users: punchApi.getUsers, records: punchApi.getRecords, courses: punchApi.getCourses,
    articles: punchApi.getArticles, leaves: punchApi.getLeaves, meals: punchApi.getMeals,
    workouts: punchApi.getWorkouts, bookmarks: punchApi.getBookmarks,
    contacts: punchApi.getContacts, resetRequests: punchApi.getResetRequests,
}
const DB_KEY = 'campus_health_db_v1'
const http = axios.create({ baseURL: 'http://localhost:3001', timeout: 8000 })
const req = (method, url, data) => http({ method, url, data }).then(res => res.data)

// 服务器 -> localStorage（启动时调用，失败自动回退本地缓存）
export async function pullFromServer() {
    try {
        const db = JSON.parse(localStorage.getItem(DB_KEY) || '{}')
        const pairs = await Promise.all(
            Object.entries(RESOURCES).map(async ([k, getter]) => [k, await getter()])
        )
        pairs.forEach(([k, v]) => { db[k] = v })
        const notice = await punchApi.getNotice()
        if (notice && notice.id) db.notice = notice
        try { db.pets = await punchApi.getPets() } catch (e) { }
        localStorage.setItem(DB_KEY, JSON.stringify(db))
        return db
    } catch (err) {
        console.warn('[store] 拉取失败，使用本地缓存：', err.message)
        return JSON.parse(localStorage.getItem(DB_KEY) || 'null')
    }
}

// localStorage -> 服务器（保存时调用；教学演示用整体覆盖）
export async function pushToServer(db) {
    const results = []
    for (const key of Object.keys(RESOURCES)) {
        const list = db[key] || []
        try {
            const old = await req('get', `/${key}`)
            await Promise.all(old.map(item => req('delete', `/${key}/${item.id}`)))
            if (Array.isArray(list) && list.length)
                await Promise.all(list.map(item => req('post', `/${key}`, item)))
            results.push([key, 'ok'])
        } catch (err) { results.push([key, 'fail: ' + err.message]) }
    }
    if (db.notice) { try { await punchApi.updateNotice(db.notice) } catch (e) { } }
    return results
}
export default { pullFromServer, pushToServer }
