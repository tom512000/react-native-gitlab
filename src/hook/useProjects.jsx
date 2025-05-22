import { useState, useEffect } from "react";
import { getProjects } from "../services/projects";
import { useAuth } from "../provider/AuthProvider";

export function useProjects() {
  const { accessToken } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setLoading(true);
    getProjects(accessToken, page).then(({ data, total }) => {
      setProjects(data);
      setTotal(total);
      setLoading(false);
    });
  }, [accessToken, page]);

  return {
    projects,
    loading,
    page,
    setPage,
    total,
  };
}
