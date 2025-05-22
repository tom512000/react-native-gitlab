import { useState, useEffect } from "react";
import { getProjectDetails } from "../services/projects";
import { useAuth } from "../provider/AuthProvider";

export function useProjectDetails(id) {
  const { accessToken } = useAuth();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getProjectDetails(accessToken, id).then((data) => {
      setProject(data);
      setLoading(false);
    });
  }, [accessToken, id]);

  return {
    project,
    loading,
  };
}
