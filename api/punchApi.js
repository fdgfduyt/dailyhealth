// axios 由 index.html 先引入 vendor/axios.min.js（UMD 版，挂到 window.axios）
const axios = (typeof window !== 'undefined' && window.axios) || null
if (!axios) console.warn('[punchApi] 未检测到 axios，请确认已引入 vendor/axios.min.js')

const http = axios.create({ baseURL: 'http://localhost:3001', timeout: 8000 })

// 统一包装：成功返回 res.data，失败抛中文错误
async function request(config) {
    try {
        const res = await http(config)
        return res.data
    } catch (err) {
        const msg = err.response
            ? `接口 ${config.method?.toUpperCase()} ${config.url} 返回 ${err.response.status}`
            : `请求失败：${err.message}（请确认 json-server 已在 3001 端口运行）`
        console.error('[punchApi]', msg, err)
        throw new Error(msg)
    }
}

export const punchApi = {
    // 用户
    getUsers: () => request({ method: 'get', url: '/users' }),
    getUser: (id) => request({ method: 'get', url: `/users/${id}` }),
    login: async (username, password) => {
        const users = await request({
            method: 'get',
            url: `/users?username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`
        })
        return users[0] || null
    },
    addUser: (u) => request({ method: 'post', url: '/users', data: u }),
    updateUser: (id, patch) => request({ method: 'patch', url: `/users/${id}`, data: patch }),
    deleteUser: (id) => request({ method: 'delete', url: `/users/${id}` }),

    // 打卡记录
    getRecords: (params = {}) => request({ method: 'get', url: '/records', params }),
    getRecordsByUser: (userId) => request({ method: 'get', url: `/records?userId=${encodeURIComponent(userId)}` }),
    addRecord: (r) => request({ method: 'post', url: '/records', data: r }),
    updateRecord: (id, patch) => request({ method: 'patch', url: `/records/${id}`, data: patch }),
    deleteRecord: (id) => request({ method: 'delete', url: `/records/${id}` }),

    // 公告 / 课程 / 知识库
    getNotice: () => request({ method: 'get', url: '/notice' }),
    updateNotice: (patch) => request({ method: 'patch', url: '/notice', data: patch }),
    getCourses: () => request({ method: 'get', url: '/courses' }),
    getArticles: (params = {}) => request({ method: 'get', url: '/articles', params }),

    // 请假 / 饮食 / 运动
    getLeaves: (p = {}) => request({ method: 'get', url: '/leaves', params: p }),
    addLeave: (d) => request({ method: 'post', url: '/leaves', data: d }),
    getMeals: (p = {}) => request({ method: 'get', url: '/meals', params: p }),
    saveMeal: (d) => request({ method: 'post', url: '/meals', data: d }),
    getWorkouts: (p = {}) => request({ method: 'get', url: '/workouts', params: p }),
    addWorkout: (d) => request({ method: 'post', url: '/workouts', data: d }),

    // 收藏 / 联系 / 找回 / 宠物
    getBookmarks: (p = {}) => request({ method: 'get', url: '/bookmarks', params: p }),
    addBookmark: (d) => request({ method: 'post', url: '/bookmarks', data: d }),
    deleteBookmark: (id) => request({ method: 'delete', url: `/bookmarks/${id}` }),
    getContacts: (p = {}) => request({ method: 'get', url: '/contacts', params: p }),
    addContact: (d) => request({ method: 'post', url: '/contacts', data: d }),
    getResetRequests: (p = {}) => request({ method: 'get', url: '/resetRequests', params: p }),
    addResetRequest: (d) => request({ method: 'post', url: '/resetRequests', data: d }),
    getPets: () => request({ method: 'get', url: '/pets' }),
    savePet: (userId, pet) => request({ method: 'patch', url: '/pets', data: { [userId]: pet } }),
}
export default punchApi
