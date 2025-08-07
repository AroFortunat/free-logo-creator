'use client'
import { useState } from "react";
import IconPicker from "./components/IconPicker";
import { Download, icons } from "lucide-react";
import ColorPicker from "./components/ColorPicker";
import Image from "next/image";
import React from "react";
import domtoimage from "dom-to-image";
import confetti from "canvas-confetti"
type IconName = keyof typeof icons
export default function Home() {
  const [selectedIcone, setselectedIcone] = useState<string>('Apple');
  const SelectedIconComponent = selectedIcone && icons[selectedIcone as IconName] ? icons[selectedIcone as IconName] : null
  const [iconSize, seticonSize] = useState<number>(200);
  const [iconStrokeWidth, seticonStrokeWidth] = useState<number>(3);
  const [iconRotation, seticonRotation] = useState<number>(0);
  const [shadow, setshadow] = useState<string>("shadow-none");
  const [shadowNumber, setshadowNumber] = useState<number>(0);
  const [radius, setradius] = useState<number>(12);
  const [activeTab, setactiveTab] = useState<"stroke" | "background" | "fill">("stroke");
  const [iconStrokeColor, seticonStrokeColor] = useState<string>("black");
  const [backgroundColor, setbackgroundColor] = useState<string>(
    "linear-gradient(45deg, rgba(255,111,97,1) 0%, rgba(255,185,120,1) 100%)");
  const [isDownloading, setisDownloading] = useState<boolean>(false);
  const [downloadCompleted, setdownloadCompleted] = useState<boolean>(false);
  const [fillColor, setfillColor] = useState<string>("yellow");
  const handleIconSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seticonSize(Number(e.target.value))
  }
  const handleIconStrokeWidthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seticonStrokeWidth(Number(e.target.value))
  }
  const handleIconRotationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seticonRotation(Number(e.target.value))
  }
  const handleRadiusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setradius(Number(e.target.value))
  }
  const handleShadowNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)
    setshadowNumber(value)
    switch (value) {
      case 25:
        setshadow("shadow-sm")
        break;
      case 50:
        setshadow("shadow-md")
        break;
      case 75:
        setshadow("shadow-lg")
        break;
      case 100:
        setshadow("shadow-2xl")
        break;
      default:
        setshadow("shadow-none")
        break;
    }
  }
  const getBackgroundStyle = () => {
    return backgroundColor.startsWith("linear-gradient") ? {
      background: backgroundColor
    } : { backgroundColor: backgroundColor }
  }
  const getPresetBackgroundStyle = (color: string) => {
    return color.startsWith("linear-gradient") ? {
      background: color
    } : { backgroundColor: color }
  }
  const logoPresets = [
    {
      id: 1,
      backgroundColor: "linear-gradient(45deg, rgba(255, 126, 95, 1) 0%, rgba(254, 180, 123, 1) 100%)", // Dégradé chaleureux
      radius: 8,
      fillColor: "blue",
      iconRotation: 0,
      iconStrokeColor: "white",
      iconStrokeWidth: 2,
      iconSize: 200,
      icon: "VenetianMask",
    },
    {
      id: 2,
      backgroundColor: "linear-gradient(45deg, rgba(255, 111, 97, 1) 0%, rgba(255, 185, 120, 1) 100%)", // Dégradé orange doux
      radius: 12,
      fillColor: "yellow",
      iconRotation: 15,
      iconStrokeColor: "black",
      iconStrokeWidth: 3,
      iconSize: 220,
      icon: "Apple",
    },
    {
      id: 3,
      backgroundColor: "linear-gradient(45deg, rgba(79, 172, 254, 1) 0%, rgba(0, 242, 254, 1) 100%)", // Dégradé bleu clair
      radius: 16,
      fillColor: "violet",
      iconRotation: 30,
      iconStrokeColor: "white",
      iconStrokeWidth: 4,
      iconSize: 240,
      icon: "Bell",
    },
    {
      id: 4,
      backgroundColor: "linear-gradient(45deg, rgba(159, 86, 217, 1) 0%, rgba(52, 152, 219, 1) 100%)", // Dégradé violet/bleu
      radius: 28,
      fillColor: "black",
      iconRotation: 90,
      iconStrokeColor: "orange",
      iconStrokeWidth: 4,
      iconSize: 300,
      icon: "Heart",
    },
    {
      id: 5,
      backgroundColor: "linear-gradient(45deg, rgba(255, 175, 189, 1) 0%, rgba(255, 195, 160, 1) 100%)", // Dégradé rose/jaune
      radius: 32,
      fillColor: "white",
      iconRotation: 120,
      iconStrokeColor: "#f1c40f",
      iconStrokeWidth: 2,
      iconSize: 220,
      icon: "MessageCircle",
    },
    {
      id: 6,
      backgroundColor: "#F29F58", // Dégradé magenta/orange
      radius: 36,
      fillColor: "#800080",
      iconRotation: 150,
      iconStrokeColor: "#fff",
      iconStrokeWidth: 3,
      iconSize: 240,
      icon: "Sun",
    },
    {
      id: 7,
      backgroundColor: "linear-gradient(45deg, rgba(54, 209, 220, 1) 0%, rgba(91, 134, 229, 1) 100%)", // Dégradé bleu/vert
      radius: 40,
      fillColor: "#008000",
      iconRotation: 180,
      iconStrokeColor: "white",
      iconStrokeWidth: 4,
      iconSize: 260,
      icon: "Zap",
    },
    {
      id: 8,
      backgroundColor: "red", // Dégradé bleu/rouge
      radius: 14,
      fillColor: "blue",
      iconRotation: 75,
      iconStrokeColor: "#fff",
      iconStrokeWidth: 3,
      iconSize: 200,
      icon: "Smile",
    },
    {
      id: 9,
      backgroundColor: "#4335A7", // Dégradé vert/rose
      radius: 18,
      fillColor: "red",
      iconRotation: 135,
      iconStrokeColor: "red",
      iconStrokeWidth: 4,
      iconSize: 280,
      icon: "ArrowUp",
    },
    {
      id: 10,
      backgroundColor: "linear-gradient(45deg, rgba(255, 105, 180, 1) 0%, rgba(244, 67, 54, 1) 100%)", // Dégradé rose/rouge
      radius: 22,
      fillColor: "#f1c40f",
      iconRotation: 75,
      iconStrokeColor: "#000",
      iconStrokeWidth: 2,
      iconSize: 210,
      icon: "Calendar",
    },
    {
      id: 11,
      backgroundColor: "#D3F1DF", // Dégradé vert/orange
      radius: 20,
      fillColor: "#e84393",
      iconRotation: 165,
      iconStrokeColor: "#FFF",
      iconStrokeWidth: 3,
      iconSize: 300,
      icon: "Star",
    },
    {
      id: 12,
      backgroundColor: "#525B44", // Dégradé orange/bleu
      radius: 26,
      fillColor: "#8e44ad",
      iconRotation: 180,
      iconStrokeColor: "white",
      iconStrokeWidth: 4,
      iconSize: 250,
      icon: "Cloud",
    }
  ];
  const handlePresetSelect = (preset: typeof logoPresets[0]) => {
    setselectedIcone(preset.icon)
    seticonSize(preset.iconSize)
    seticonStrokeWidth(preset.iconStrokeWidth)
    seticonRotation(preset.iconRotation)
    setradius(preset.radius * 8)
    seticonStrokeColor(preset.iconStrokeColor)
    setbackgroundColor(preset.backgroundColor)
    setfillColor(preset.fillColor)
  }
  const handleDownloadImage = (format: "png" | "svg") => {
    setisDownloading(true)
    setdownloadCompleted(false)
    const elementHtmlDownload = document.getElementById('ContainerIconeDownload')
    if (elementHtmlDownload) {
      let imagePromise;
      if (format == "svg") {
        imagePromise = domtoimage.toSvg(elementHtmlDownload, { bgcolor: undefined })

      }
      else {
        imagePromise = domtoimage.toPng(elementHtmlDownload, { bgcolor: undefined })
      }
      imagePromise.then((dataUrl: string) => {
        const link = document.createElement("a")
        link.href = dataUrl
        link.download = `logo.${format}`
        link.click()
        confetti({
          particleCount:1000,
          spread:70,
          origin:{y:0.6},
          zIndex:9999
        })
        setisDownloading(false)
        setdownloadCompleted(true)
      })
        .catch((error: any) => {
          console.error(error)
          setisDownloading(false)
        })
    }
  }
  return (
    <div>
      <section className="flex flex-col md:flex-row md:justify-between">
        <div className="md:w-1/4 p-5">
          <div className="flex items-center justify-center space-x-2 mb-4 w-full">
            <button
              className={`btn w-1/3 ${activeTab === 'stroke' ? 'btn-secondary' : ''}`}
              onClick={() => setactiveTab("stroke")}
            >
              Bordure
            </button>
            <button
              className={`btn w-1/3 ${activeTab === 'background' ? 'btn-secondary' : ''}`}
              onClick={() => setactiveTab("background")}
            >
              Arrière-plan
            </button>
            <button
              className={`btn w-1/3 ${activeTab === 'fill' ? 'btn-secondary' : ''}`}
              onClick={() => setactiveTab("fill")}
            >
              Remplissage
            </button>
          </div>
          {activeTab === 'stroke' && (
            <ColorPicker
              color={iconStrokeColor}
              allowGradient={false}
              onColorChange={seticonStrokeColor}
            />
          )}
          {activeTab === 'background' && (
            <ColorPicker
              color={backgroundColor}
              allowGradient={true}
              onColorChange={setbackgroundColor}
            />
          )}
          {activeTab === 'fill' && (
            <ColorPicker
              color={fillColor}
              allowGradient={false}
              onColorChange={setfillColor}
            />
          )}

        </div>
        <div className="md:w-2/4 flex justify-center items-center h-screen bg-[url('/file.svg')] bg-cover bg-center border border-base-200 pt-4 relative">
          <div className=" flex items-center justify-between absolute top-0 left-0 bg-base-100 z-50 w-full">
            <div className="flex items-center italic">
              <Image
                alt="ceci est une logo"
                width={500}
                height={500}
                src={'/logo.png'}
                className="w-10 h-10 mr-2"
              />
              <span className="font-semibold text-2xl">e</span>
              <span className="font-bold text-2xl text-secondary ml-2">Logo</span>
            </div>
            <div className="flex items-center ">
              <IconPicker
                selected={selectedIcone}
                onIconSelect={setselectedIcone}
              />
              <button
                onClick={() => {
                  const modalActive = (document.getElementById('my_modal_1') as HTMLDialogElement)
                  if (modalActive) {
                    modalActive.showModal()
                    setdownloadCompleted(false)
                  }
                }}
                className="btn ml-5"
              >Télécharger <Download className="w-4" /></button>
            </div>

          </div>
          <div
            className="bg-neutral-content/10 hover:bg-neutral-content/20 aspect-square border-2 border-base-300 hover:border-neutral/15 border-dashed p-5 md:p-20">
            <div
              id="ContainerIconeDownload"
              className={`w-[450px] h-[450px] flex justify-center items-center ${shadow}`}
              style={{
                ...getBackgroundStyle(),
                borderRadius: `${radius}px`
              }}
            >
              {SelectedIconComponent && (
                <SelectedIconComponent
                  size={iconSize}
                  style={{
                    strokeWidth: iconStrokeWidth,
                    fill: fillColor,
                    stroke: iconStrokeColor,
                    display: 'block',
                    transform: `rotate(${iconRotation}deg)`
                  }}
                />
              )}

            </div>
          </div>
        </div>
        <div className="md:w-1/4 p-5">
          <div className="mt-4">
            <div className="flex justify-between mb-3 text-gray-500">
              <label className="badge badge-ghost" htmlFor="">Taille</label>
              <span>{iconSize} px</span>
            </div>
            <input
              onChange={handleIconSizeChange}
              type="range"
              min={95}
              max="300"
              value={iconSize}
              className="range range-secondary" />
          </div>
          <div className="mt-4">
            <div className="flex justify-between mb-3 text-gray-500">
              <label className="badge badge-ghost" htmlFor="">Bordure</label>
              <span>{iconStrokeWidth} px</span>
            </div>
            <input
              onChange={handleIconStrokeWidthChange}
              type="range"
              min={1}
              max="4"
              value={iconStrokeWidth}
              className="range range-secondary" />
          </div>
          <div className="mt-4">
            <div className="flex justify-between mb-3 text-gray-500">
              <label className="badge badge-ghost" htmlFor="">Rotation</label>
              <span>{iconRotation} °</span>
            </div>
            <input
              onChange={handleIconRotationChange}
              type="range"
              min={-180}
              max="180"
              value={iconRotation}
              className="range range-secondary" />
          </div>
          <div className="mt-4">
            <div className="flex justify-between mb-3 text-gray-500">
              <label className="badge badge-ghost" htmlFor="">Shadow</label>
              <span>{shadow.replace("shadow-", "")} </span>
            </div>
            <input
              onChange={handleShadowNumberChange}
              type="range"
              min={0}
              max="100"
              step={25}
              value={shadowNumber}
              className="range range-secondary" />
          </div>
          <div className="mt-4">
            <div className="flex justify-between mb-3 text-gray-500">
              <label className="badge badge-ghost" htmlFor="">Arrondi</label>
              <span>{radius} px </span>
            </div>
            <input
              onChange={handleRadiusChange}
              type="range"
              min={0}
              max="300"
              step={25}
              value={radius}
              className="range range-secondary" />
          </div>
          <div className="mt-5">
            <h3 className="text-lg font-bold mb-4">Préreglages</h3>
            <div className="flex flex-wrap gap-2">
              {logoPresets.map((preset, key) => (
                <div
                  onClick={() => handlePresetSelect(preset)}
                  key={key}
                  className={`w-16 h-16 flex justify-center items-center cursor-pointer`}
                  style={{
                    ...getPresetBackgroundStyle(preset.backgroundColor),
                    borderRadius: `${preset.radius}px`
                  }}
                >
                  {icons[preset.icon as keyof typeof icons] && (
                    React.createElement(icons[preset.icon as keyof typeof icons], {
                      size: 30,
                      style: {
                        strokeWidth: preset.iconStrokeWidth,
                        fill: preset.fillColor,
                        stroke: preset.iconStrokeColor,
                        display: 'block',
                        transform: `rotate(${preset.iconRotation}deg)`
                      }
                    })
                  )}

                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <dialog id="my_modal_1" className="modal">
        <div className="modal-box">
          <form method="dialog">
            {/* if there is a button in form, it will close the modal */}
            <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
          </form>
          {isDownloading ? (
            <div className="flex justify-center">
              <progress className="progress w-full my-20 progress-secondary"></progress>
            </div>
          ) : downloadCompleted ? (
            <div className="text-center my-4">
              <p className="text-md font-bold">Téléchargement terminer avec succès</p>
            </div>
          ) : (
            <div>
              <h3 className="font-bold text-lg text-center mb-4">Choisisez un format</h3>
              <div className=" space-x-3 flex justify-center items-center">
                <button
                  onClick={() => handleDownloadImage("png")}
                  className="btn">PNG</button>
                <button
                  onClick={() => handleDownloadImage("svg")}
                  className="btn">SVG</button>
              </div>
            </div>
          )}

        </div>
      </dialog>
    </div>
  );
}
