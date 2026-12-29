"use client"

import Header from "@/components/header"
import { useState } from "react"
import { useDispatch } from "react-redux"
import { createVacancy } from "@/app/store/slices/vacancySlice"
import dynamic from "next/dynamic"
import { useRouter } from "next/navigation"

const Editor = dynamic(() => import("@/components/editor"), {
    ssr: false
})

export default function CreateVacancy() {
    const [name, setName] = useState("")
    const [about_company, setAbout_company] = useState("")
    const [description, setDescription] = useState("")
    const [event_date, setEvent_date] = useState("")
    const [address, setAddress] = useState("")
    const [materials, setMaterials] = useState([
        { title: "", url: "" }
    ])
    const [branding_photo, setBrandingPhoto] = useState(null)

    const router = useRouter()
    const dispatch = useDispatch()

    const updateMaterial = (index, field, value) => {
        setMaterials((current) =>
            current.map((item, i) =>
                i === index ? { ...item, [field]: value } : item
            )
        )
    }

    const addMaterial = () => {
        setMaterials((current) => [
            { title: "", url: "" },
            ...current
        ])
    }

    const removeMaterial = (index) => {
        setMaterials((current) => current.filter((_, i) => i !== index))
    }

    const handleSave = () => {
        dispatch(createVacancy({
            name,
            about_company,
            description,
            event_date,
            address,
            materials: materials
                .filter((item) => item.url.trim())
                .map((item) => ({
                    title: item.title.trim(),
                    url: item.url.trim()
                })),
            branding_photo
        }, router))
    }

    return (
        <main>
            <Header />
            <div className="container p7">
                <h1>Создание воркшопа</h1>

                <fieldset className="fieldset-vertical">
                    <label>Название воркшопа</label>
                    <input
                        className="input"
                        placeholder="Введите название"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </fieldset>

                <fieldset className="fieldset-vertical fieldset-md">
                    <label>Спикер</label>
                    <textarea
                        className="textarea"
                        value={about_company}
                        onChange={(e) => setAbout_company(e.target.value)}
                        rows="2"
                    />
                </fieldset>

                <fieldset className="fieldset-vertical fieldset-md">
                    <label>Описание</label>
                    <div className="editor-field">
                        <Editor data={description} onChange={setDescription} />
                    </div>
                </fieldset>

                <fieldset className="fieldset-vertical fieldset-md">
                    <label>Дата и время</label>
                    <input
                        className="input"
                        type="datetime-local"
                        value={event_date}
                        onChange={(e) => setEvent_date(e.target.value)}
                    />                    
                </fieldset>                                 

                <fieldset className="fieldset-vertical">
                    <label>Адрес</label>
                    <input className="input" placeholder="Введите адрес" type="text" value={address} onChange={(e)=>setAddress(e.target.value)}/>
                </fieldset>

                <fieldset className="fieldset-vertical fieldset-md">
                    <label>Материалы к воркшопу</label>

                    <button
                        className="button button-secondary-bordered"
                        type="button"
                        onClick={addMaterial}
                    >
                        + Добавить материал
                    </button>

                    {materials.map((material, index) => (
                        <div
                            key={index}
                            className="flex flex-ai-c"
                            style={{ gap: "8px", marginBottom: "8px" }}
                        >
                            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
                                <input
                                    className="input"
                                    type="text"
                                    placeholder="Название (заполняется для всех материалов или ни для одного)"
                                    value={material.title}
                                    onChange={(e) => updateMaterial(index, "title", e.target.value)}
                                />
                                <input
                                    className="input"
                                    type="url"
                                    placeholder="https://..."
                                    value={material.url}
                                    onChange={(e) => updateMaterial(index, "url", e.target.value)}
                                />
                            </div>

                            <button
                                className="button button-secondary-bordered"
                                type="button"
                                onClick={() => removeMaterial(index)}
                                aria-label="Удалить материал"
                            >
                                −
                            </button>
                        </div>
                    ))}
                </fieldset>

                <fieldset className="fieldset-vertical">
                    <label>Превью к воркшопу</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setBrandingPhoto(e.target.files?.[0] ?? null)}
                    />
                </fieldset>

                <button
                    className="button button-primary"
                    type="button"
                    onClick={handleSave}
                >
                    Создать воркшоп
                </button>
            </div>
        </main>
    )
}
