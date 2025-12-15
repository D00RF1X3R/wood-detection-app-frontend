import { useEffect, useState } from "react";
import ImageUpload from "../shared/utils/ImageUpload"
import CustomGallery from "../shared/utils/customGallery";

export default function PredictComponent() {
    const [images, setImages] = useState<string[]>([])
    const [imagesCurrent, setImagesCurrent] = useState<string[]>([])
    const [imagesNoBack, setImagesNoBack] = useState<string[]>([])
    const [images_history, setImagesHistory] = useState<string[]>([])
    const [visible, setVisible] = useState(false)
    const buttonClass = {
        visible: "mt-5 w-full visible absolute flex items-center flex-col",
        invisible: "mt-5 w-full invisible absolute flex items-center flex-col"
    }
    useEffect(() => {
        
        let imgNoBack: string[] = []
        let imgCurr: string[] = []
        let imgHistory: string[] = [...images_history.slice()]
        images.forEach((img, idx) => {
            if (idx % 2 == 0){
                imgCurr.push(img)
                imgHistory.push(img)
            } else {
                imgNoBack.push(img)
            }
            
        });
        setImagesHistory(imgHistory)
        setImagesCurrent(imgCurr)
        setImagesNoBack(imgNoBack)
    }, [images])
    console.log(imagesCurrent)
    return (
        <div className={"flex row h-[90%] pt-20  justify-evenly"}>
            <div className={"w-[45%] bg-bgBaseD rounded-[4px] flex items-center flex-col"}>
                <h3 className="text-tLightD pl-2 mt-5 text-heading3 ">
                    Последние детектированные изображения
                </h3>
                <div className="relative h-[75%] w-full">
                    <CustomGallery className="mt-5 w-full flex items-center flex-col" images={imagesCurrent} />
                </div>
                
                <ImageUpload className="mt-5 w-[50%]" setImages={setImages}/>
            </div>
            <div className={"w-[45%] bg-bgBaseD rounded-[4px] flex items-center flex-col"}>
                <h3 className="text-tLightD pl-2 mt-5 text-heading3 ">
                    Все детектированные изображения
                </h3>
                <div className="relative h-[75%] w-full">
                    <CustomGallery className={!visible ? buttonClass.invisible : buttonClass.visible} images={images_history}/>
                    <CustomGallery className={visible ? buttonClass.invisible : buttonClass.visible} images={imagesNoBack}/>
                </div>
                <div className="flex w-full justify-center gap-20 mt-5">
                    <button 
                        className="bg-primary text-[32px] text-tLightD p-2 rounded-[4px] w-[25%] h-18.75 hover:bg-primary/70 cursor-pointer transition duration-150"
                        onClick={() => setVisible(true)}    
                    >С фонами</button>
                    <button 
                        className="bg-primary text-[32px] text-tLightD p-2 rounded-[4px] w-[25%] h-18.75 hover:bg-primary/70 cursor-pointer transition duration-150 "
                        onClick={() => setVisible(false)}
                        
                    >Без фонов</button>
                </div>
            </div>
        </div>
    )
}