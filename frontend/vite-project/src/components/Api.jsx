import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:3000/explorer",
});

export function getExplorerData() {
  return api.get("/list");
}

export function readFile(path) {
  return api.get("/file/content", {
    params: {
      path: path,
    },
  });
}

export function updateFile({ path, data }) {
  console.log(path, data)
  return api.put("/file/content", {content: data}, {
    params: {
      path: path,
    },
  });
}

export function createFile({ path, name }) {
  return api.post("/file/create", {name:name, dirPath: path});
}

export function createFolder({ path, name }) {
  return api.post("/folder/create", {name:name, dirPath: path});
}

export function deleteFile({path}) {
  return api.delete("/file/delete", {
    params: {
      path: path,
    },
  });
}

export function deleteFolder({path}) {
  return api.delete("/folder/delete", {
    params: {
      path: path,
    },
  });
}
