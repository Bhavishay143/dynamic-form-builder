import { useEffect } from "react";

const useAutosave = (key, data) => {
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(data));
  }, [key, data]);
};

export default useAutosave;
