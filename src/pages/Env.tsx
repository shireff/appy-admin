import React, { useState, useEffect, ChangeEvent } from "react";
import token from "./../config/authService";
interface EnvVar {
  id: string;
  key: string;
  value: string;
  target: string[];
}

const projectID = "prj_eAguosPtgDgiAoL42CWE5RZCnIAw";

const Env: React.FC = () => {
  const [envVars, setEnvVars] = useState<EnvVar[]>([]);
  const [key, setKey] = useState<string>("");
  const [value, setValue] = useState<string>("");
  const [type, setType] = useState<string>("plain");
  const [target, setTarget] = useState<string>("preview");
  const [gitBranch, setGitBranch] = useState<string>("");

  const fetchEnvVars = async () => {
    try {
      const response = await fetch(
        `https://api.vercel.com/v10/projects/${projectID}/env`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Failed to fetch environment variables:", errorData);
        return;
      }

      const data = await response.json();
      setEnvVars(data); // Assuming data is an array of EnvVar objects
    } catch (error) {
      console.error("Error fetching environment variables:", error);
    }
  };

  const handleCreateEnvVar = async () => {
    try {
      const response = await fetch(
        `https://api.vercel.com/v10/projects/${projectID}/env`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            key,
            value,
            type,
            target: [target],
            gitBranch,
            comment: `Created via React UI`,
          }),
        }
      );

      if (response.ok) {
        fetchEnvVars(); // Refresh environment variables after successful creation
        setKey("");
        setValue("");
        setGitBranch("");
      } else {
        const errorData = await response.json();
        console.error("Failed to create environment variable:", errorData);
      }
    } catch (error) {
      console.error("Error creating environment variable:", error);
    }
  };

  const handleDeleteEnvVar = async (envVarId: string) => {
    try {
      const response = await fetch(
        `https://api.vercel.com/v10/projects/${projectID}/env/${envVarId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        fetchEnvVars(); // Refresh environment variables after successful deletion
      } else {
        const errorData = await response.json();
        console.error("Failed to delete environment variable:", errorData);
      }
    } catch (error) {
      console.error("Error deleting environment variable:", error);
    }
  };

  useEffect(() => {
    fetchEnvVars(); // Fetch environment variables on component mount
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Environment Variables</h1>
      <div className="mb-8">
        {envVars.length > 0 ? (
          envVars.map((envVar) => (
            <div
              key={envVar.id}
              className="flex justify-between items-center mb-2 p-4 border rounded"
            >
              <div>
                <p className="font-semibold">{envVar.key}</p>
                <p>{envVar.value}</p>
                <p className="text-sm text-gray-600">
                  {envVar.target.join(", ")}
                </p>
              </div>
              <button
                onClick={() => handleDeleteEnvVar(envVar.id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          ))
        ) : (
          <p>No environment variables found.</p>
        )}
      </div>
      <div className="mb-4">
        <h2 className="text-xl font-bold mb-2">
          Create New Environment Variable
        </h2>
        <input
          type="text"
          placeholder="Key"
          value={key}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setKey(e.target.value)
          }
          className="border p-2 mr-2 rounded"
        />
        <input
          type="text"
          placeholder="Value"
          value={value}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setValue(e.target.value)
          }
          className="border p-2 mr-2 rounded"
        />
        <select
          value={type}
          onChange={(e: ChangeEvent<HTMLSelectElement>) =>
            setType(e.target.value)
          }
          className="border p-2 mr-2 rounded"
        >
          <option value="plain">Plain</option>
          <option value="secret">Secret</option>
        </select>
        <select
          value={target}
          onChange={(e: ChangeEvent<HTMLSelectElement>) =>
            setTarget(e.target.value)
          }
          className="border p-2 mr-2 rounded"
        >
          <option value="preview">Preview</option>
          <option value="production">Production</option>
          <option value="development">Development</option>
        </select>
        <input
          type="text"
          placeholder="Git Branch"
          value={gitBranch}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setGitBranch(e.target.value)
          }
          className="border p-2 mr-2 rounded"
        />
        <button
          onClick={handleCreateEnvVar}
          className="bg-blue-500 text-white p-2 rounded"
        >
          Create
        </button>
      </div>
    </div>
  );
};

export default Env;
