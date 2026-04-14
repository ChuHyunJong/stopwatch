import { useDispatch, useSelector } from 'react-redux';
import { deleteById, findAll, save } from '../api/stopwatchApi';
import { setError, setLoading, setVoList } from '../store/stopwatchSlice';

export default function useStopwatch() {
  const dispatch = useDispatch();
  const { voList, loading, error } = useSelector((state) => state.stopwatch);

  async function fetchStopwatchVoList() {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      const resp = await findAll();
      dispatch(setVoList(resp.data));
    } catch (e) {
      dispatch(setError(e));
    } finally {
      dispatch(setLoading(false));
    }
  }

  async function saveStopwatch(vo) {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      await save(vo);
    } catch (e) {
      dispatch(setError(e));
      throw e;
    } finally {
      dispatch(setLoading(false));
    }
  }

  async function deleteStopwatchById(id) {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));
      await deleteById(id);
    } catch (e) {
      dispatch(setError(e));
      throw e;
    } finally {
      dispatch(setLoading(false));
    }
  }

  return {
    voList,
    loading,
    error,
    fetchStopwatchVoList,
    saveStopwatch,
    deleteStopwatchById,
  };
}
