import axios from 'axios'

const api = axios.create({
    baseURL: 'http://localhost:5000',
})

export async function getSeries() {
    const res = await api.get('/series')
    return res.data
}

export async function createSerie(serie) {
    const res = await api.post('/series', serie)
    return res.data
}

export async function updateSerie(serie) {
    const res = await api.put('/series', serie)
    return res.data
}

export async function deleteSerie(id) {
    const res = await api.delete(`/series/${id}`)
    return res.data
}