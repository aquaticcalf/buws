import { writeFileSync, mkdirSync } from "fs"
import { basename } from "path"

const urls = (await Bun.file("vendor-files.txt").text()).trim().split("\n")

mkdirSync("vendor", { recursive: true })

for (const url of urls) {
    const parsedurl = new URL(url)
    let vendorpath = ""
    if (parsedurl.hostname === "raw.githubusercontent.com") {
        const pathparts = parsedurl.pathname.split("/").filter((p) => p)
        const vendor = pathparts[0] || "unknown"
        const repo = pathparts[1] || "unknown"
        vendorpath = `${vendor}/${repo}`
    } else {
        vendorpath = parsedurl.hostname
    }
    const filename = basename(url)
    mkdirSync(`vendor/${vendorpath}`, { recursive: true })
    const response = await fetch(url)
    const content = await response.text()
    writeFileSync(`vendor/${vendorpath}/${filename}`, content)
}
