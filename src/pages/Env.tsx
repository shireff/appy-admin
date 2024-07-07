import React, { useState, useEffect } from "react";

interface EnvVar {
  id: string;
  key: string;
  value: string;
  target: string[];
  type: string;
}

const projectID = "prj_eAguosPtgDgiAoL42CWE5RZCnIAw";
const token = "WaxWiqBIDmiP6RK9gHFH0h4J";

const Env: React.FC = () => {
  const [envVars, setEnvVars] = useState<EnvVar[]>([]);
  const [createKey, setCreateKey] = useState<string>("");
  const [createValue, setCreateValue] = useState<string>("");
  const [createType, setCreateType] = useState<string>("plain");
  const [createTarget, setCreateTarget] = useState<string>("preview");
  const [updateEnvVar, setUpdateEnvVar] = useState<EnvVar | null>(null);
  const [updateValue, setUpdateValue] = useState<string>("");

  useEffect(() => {
    fetchEnvVars();
  }, []);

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
      setEnvVars(data.envs);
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
            key: createKey,
            value: createValue,
            type: createType,
            target: [createTarget],
            comment: `Created via React UI`,
          }),
        }
      );

      if (response.ok) {
        fetchEnvVars();
        setCreateKey("");
        setCreateValue("");
      } else {
        const errorData = await response.json();
        console.error("Failed to create environment variable:", errorData);
      }
    } catch (error) {
      console.error("Error creating environment variable:", error);
    }
  };

  const handleUpdateEnvVar = async (envVarId: string) => {
    try {
      const response = await fetch(
        `https://api.vercel.com/v10/projects/${projectID}/env/${envVarId}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            value: updateValue,
            comment: `Updated via React UI`,
          }),
        }
      );

      if (response.ok) {
        fetchEnvVars();
        setUpdateEnvVar(null);
        setUpdateValue("");
      } else {
        const errorData = await response.json();
        console.error("Failed to update environment variable:", errorData);
      }
    } catch (error) {
      console.error("Error updating environment variable:", error);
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
        fetchEnvVars();
      } else {
        const errorData = await response.json();
        console.error("Failed to delete environment variable:", errorData);
      }
    } catch (error) {
      console.error("Error deleting environment variable:", error);
    }
  };

  const renderEnvVarValue = (envVar: EnvVar) => {
    if (envVar.type === "sensitive") {
      return <span className="text-red-500">This value is secret</span>;
    }
    return <span>{envVar.value}</span>;
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Environment Variables</h1>

      <div className="mb-4">
        <h2 className="text-xl font-bold mb-2">
          Create New Environment Variable
        </h2>
        <input
          type="text"
          placeholder="Key"
          value={createKey}
          onChange={(e) => setCreateKey(e.target.value)}
          className="border p-2 mr-2 rounded"
        />
        <input
          type="text"
          placeholder="Value"
          value={createValue}
          onChange={(e) => setCreateValue(e.target.value)}
          className="border p-2 mr-2 rounded"
        />
        <select
          value={createType}
          onChange={(e) => setCreateType(e.target.value)}
          className="border p-2 mr-2 rounded"
        >
          <option value="plain">Plain</option>
          <option value="sensitive">Sensitive</option>
        </select>
        <select
          value={createTarget}
          onChange={(e) => setCreateTarget(e.target.value)}
          className="border p-2 mr-2 rounded"
        >
          <option value="preview">Preview</option>
          <option value="production">Production</option>
          <option value="development">Development</option>
        </select>
        <button
          onClick={handleCreateEnvVar}
          className="bg-blue-500 text-white p-2 rounded"
        >
          Create
        </button>
      </div>

      <div className="mb-8">
        {envVars.length > 0 ? (
          envVars.map((envVar) => (
            <div
              key={envVar.id}
              className="flex justify-between items-center mb-2 p-4 border rounded"
            >
              <div>
                <p className="font-semibold">{envVar.key}</p>
                {renderEnvVarValue(envVar)}
                <p className="text-sm text-gray-600">
                  {envVar.target.join(", ")}
                </p>
              </div>
              <div>
                {updateEnvVar && updateEnvVar.id === envVar.id ? (
                  <>
                    <input
                      type="text"
                      placeholder="New Value"
                      value={updateValue}
                      onChange={(e) => setUpdateValue(e.target.value)}
                      className="border p-2 mr-2 rounded"
                    />
                    <button
                      onClick={() => handleUpdateEnvVar(envVar.id)}
                      className="bg-blue-500 text-white p-2 rounded"
                    >
                      Update
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setUpdateEnvVar(envVar)}
                    className="bg-blue-500 text-white p-2 rounded mr-2"
                  >
                    Update
                  </button>
                )}
                <button
                  onClick={() => handleDeleteEnvVar(envVar.id)}
                  className="bg-red-500 text-white p-2 rounded"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No environment variables found.</p>
        )}
      </div>
    </div>
  );
};

export default Env;
