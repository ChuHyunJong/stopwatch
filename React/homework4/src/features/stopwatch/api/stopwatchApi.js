import api from '../../../app/api/axios';

export async function save(vo) {
  return await api.post(`stopwatch`, vo);
}

export async function findAll() {
  return await api.get(`stopwatch`);
}

export async function deleteById(id) {
  return await api.delete(`stopwatch/${id}`);
}
