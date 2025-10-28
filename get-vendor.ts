import { writeFileSync, mkdirSync } from "fs"
import { basename } from "path"

const urls = (await Bun.file("vendor-files.txt").text()).trim().split("\n")

mkdirSync("vendor", { recursive: true })

for (const url of urls) {
    const filename = basename(url)
    const response = await fetch(url)
    const content = await response.text()
    writeFileSync(`vendor/${filename}`, content)
}
