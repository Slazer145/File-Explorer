import express from "express";
import fs from "node:fs/promises";
import { dirname } from "path";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.join(dirname(__filename), "root");

app.use(cors());
app.use(express.json());

async function generateFolderList(currDir) {
    const items = await fs.readdir(currDir, { withFileTypes: true });
    console.log(__dirname);
    return Promise.all(items.map(async (item) => {
        const isFolder = item.isDirectory();

        return {
            name: item.name,
            isFolder: isFolder,
            children: isFolder ? await generateFolderList(path.join(currDir, item.name)) : []
        };
    }));
}

app.get("/explorer/list", async (req, res) => {
    const arr = await generateFolderList(__dirname);
    res.json(arr)
})

app.get("/explorer/file/content", async (req, res) => {
    const param = req.query.path;
    const filePath = path.join(__dirname, param)
    const fileContent = {
        content: ""
    };
    fileContent.content = await fs.readFile(filePath, "utf8")
    res.json(fileContent)
})

app.put("/explorer/file/content", async (req, res) => {
    const param = req.query.path;
    const content = req.body.content;
    const filePath = path.join(__dirname, param);
    const fileContent = {
        content: ""
    };
    await fs.writeFile(filePath, content, "utf8")
    fileContent.content = await fs.readFile(filePath, "utf8")
    res.json(fileContent)
})

app.post("/explorer/file/create", async (req, res) => {
    const { name, dirPath } = req.body;
    const targetPath = path.join(__dirname, dirPath, name)
    try {
        await fs.writeFile(targetPath, "", "utf8");
        console.log("file added")
    } catch (error) {
        console.error(error)
    }
    res.json(req.body)
})

app.post("/explorer/folder/create", async (req, res) => {
    const { name, dirPath } = req.body;
    const targetPath = path.join(__dirname, dirPath, name)
    try {
        await fs.mkdir(targetPath);
        console.log("folder added")
    } catch (error) {
        console.error(error)
    }
    res.json(req.body)
})

app.delete("/explorer/file/delete", async (req, res) => {
    const filePath = req.query.path;
    const targetPath = path.join(__dirname, filePath)
    console.log(targetPath)
    await fs.unlink(targetPath)
    res.send("File deleted")
})

app.delete("/explorer/folder/delete", async (req, res) => {
    const filePath = req.query.path;
    const targetPath = path.join(__dirname, filePath)
    await fs.rm(targetPath, { recursive: true, force: true })
    res.send("Folder deleted")
})

app.listen(3000, () => {
    console.log("Server is running at port 3000")
})

