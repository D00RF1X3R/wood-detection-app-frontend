import JSZip from "jszip";


export async function unzipImages(images: Response) {
    let arrayBuffer = await images.arrayBuffer();
    let imageUrls: string[] = []

    const zip = await JSZip.loadAsync(arrayBuffer);
    for (const fileName of Object.keys(zip.files)) {
        const file = zip.files[fileName];
        if (!file.dir) {
          const blob = await file.async("blob");
          const url = URL.createObjectURL(blob);
          imageUrls.push(url);
        }

    }
    return imageUrls
}