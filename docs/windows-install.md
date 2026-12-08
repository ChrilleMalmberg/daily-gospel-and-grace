# How to install My Faith on Windows

My Faith for Windows is a portable desktop app: nothing is installed, and the Bible, the Book of Enoch, the Gospel of Thomas and search are inside the folder, so it works without an internet connection.

## Requirements

- Windows 10 or 11, 64-bit.

## Download and start

1. Open the project’s [Releases page](https://github.com/ChrilleMalmberg/daily-gospel-and-grace/releases) and download **`My-Faith-Windows.zip`** from **Assets**.
2. Right-click the downloaded file and choose **Extract All…**. Do not start the app from inside the zip.
3. Open the extracted **My-Faith-Windows** folder and double-click **`My Faith.exe`**.
4. The app is not code-signed, so Windows may show “Windows protected your PC”. Choose **More info**, then **Run anyway**.

To keep it handy, right-click `My Faith.exe` and choose **Show more options → Send to → Desktop (create shortcut)**. Keep the whole folder together; the `.exe` does not work on its own.

## Updates and removal

To update, download the newer zip and replace the folder. To remove the app, delete the folder.

Only use the zip from this repository. Links to external sources open in your web browser and need internet access. The app’s typefaces are loaded from the internet; offline, Windows uses a similar serif typeface instead.

## Building it yourself

The Windows app wraps the same static build as the Android app with [Electron](https://www.electronjs.org/), using the files in `electron/`. With Bun and Node.js 22 or newer (the output goes to a folder beside the repository, so it is never committed):

```bash
CAPACITOR_BUILD=true bun run build
mkdir -p ../my-faith-desktop/app
cp electron/main.cjs electron/package.json ../my-faith-desktop/app/
cp -r dist/client ../my-faith-desktop/app/dist
npx @electron/packager ../my-faith-desktop/app "My Faith" --platform=win32 --arch=x64 --no-asar --out=../my-faith-desktop/release
```

On Windows PowerShell, set the variable with `$env:CAPACITOR_BUILD="true"` first and use the equivalent copy commands.
