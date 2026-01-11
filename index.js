const path = require('path');
const fs = require('fs');
const EventEmitter = require('events');
const os = require('os');

function logCurrentDetails() {
    console.log({ File: __filename, Dir: __dirname });
}

function getFileName(filePath) {
    return path.basename(filePath);
}

function buildPath(pathObj) {
    return path.format(pathObj);
}

function getExtension(filePath) {
    return path.extname(filePath);
}

function parsePath(filePath) {
    const parsed = path.parse(filePath);
    return { Name: parsed.name, Ext: parsed.ext };
}

function isAbsolute(filePath) {
    return path.isAbsolute(filePath);
}

function joinSegments(...segments) {
    return path.join(...segments);
}

function resolvePath(relativePath) {
    return path.resolve(relativePath);
}

function joinTwoPaths(path1, path2) {
    return path.join(path1, path2);
}

function deleteFileAsync(filePath) {
    fs.unlink(filePath, (err) => {
        if (err) console.error(err);
        else console.log(`The ${path.basename(filePath)} is deleted.`);
    });
}

function createFolderSync(folderPath) {
    if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath);
        console.log("Success");
    }
}

const myEmitter = new EventEmitter();

myEmitter.on('start', () => {
    console.log("Welcome event triggered!");
});

myEmitter.on('login', (username) => {
    console.log(`User logged in: ${username}`);
});

function readFileSync(filePath) {
    if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, 'utf8');
        console.log(`the file content => "${content}"`);
    }
}

function writeFileAsync(filePath, content) {
    fs.writeFile(filePath, content, (err) => {
        if (!err) console.log("File saved successfully");
    });
}

function checkDirExists(dirPath) {
    return fs.existsSync(dirPath);
}

function getOsDetails() {
    return { Platform: os.platform(), Arch: os.arch() };
}

logCurrentDetails();
console.log(getFileName("/user/files/report.pdf"));
console.log(buildPath({ dir: "/folder", name: "app", ext: ".js" }));
console.log(getExtension("/docs/readme.md"));
console.log(parsePath("/home/app/main.js"));
console.log(isAbsolute("/home/user/file.txt"));
console.log(joinSegments("src", "components", "App.js"));
console.log(resolvePath("./index.js"));
console.log(joinTwoPaths("/folder1", "folder2/file.txt"));

fs.writeFileSync('temp_delete.txt', 'delete me');
deleteFileAsync('temp_delete.txt');

createFolderSync('new_folder');

myEmitter.emit('start');
myEmitter.emit('login', 'Ahmed');

fs.writeFileSync('./notes.txt', 'This is a note.');
readFileSync('./notes.txt');

writeFileAsync('./async.txt', 'Async save');

console.log(checkDirExists('./notes.txt'));
console.log(getOsDetails());