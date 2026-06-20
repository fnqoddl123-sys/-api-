import axiosInstance from '../api/axiosInstance'

export async function fetchAnnouncements({ pageIndex = 1, pageUnit = 20 } = {}) {
  const { data } = await axiosInstance.get('/announcements', {
    params: { pageIndex, pageUnit },
  })
  return data
}
