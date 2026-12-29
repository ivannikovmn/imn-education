"use client"

import Header from "@/components/header"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import dynamic from "next/dynamic"
import { useRouter, useParams } from "next/navigation"
import { getVacancyById, editVacancy } from "@/app/store/slices/vacancySlice"
import { END_POINT } from "@/config/end-point"
import Image from "next/image"

const Editor = dynamic(() => import("@/components/editor"), {
    ssr: false
})

function EditVacancyForm({ vacancy, router, dispatch }) {
    const [name, setName] = useState(vacancy.name ?? "")
    const [about_company, setAbout_company] = useState(vacancy.about_company ?? "")
    const [description, setDescription] = useState(vacancy.description ?? "")
    const [event_date, setEvent_date] = useState(() => {
        if (!vacancy.event_date) return ""

        return new Intl.DateTimeFormat("sv-SE", {
            timeZone: "Asia/Almaty",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23"
        })
            .format(new Date(vacancy.event_date))
            .replace(" ", "T")
    })
    const [address, setAddress] = useState(vacancy.address ?? "")
    const [materials, setMaterials] = useState(
        Array.isArray(vacancy.materials) && vacancy.materials.length
            ? vacancy.materials.map((item) =>
                typeof item === "string"
                    ? { title: "", url: item }
                    : {
                        title: item.title ?? "",
                        url: item.url ?? ""
                    }
            )
            : [{ title: "", url: "" }]
    )
    const [branding_photo, setBrandingPhoto] = useState(null)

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
        dispatch(editVacancy({
            id: vacancy.id,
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
        <div className="container p7">
            <h1>Редактирование воркшопа</h1>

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
                    rows="5"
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
                <input
                    className="input"
                    placeholder="Введите адрес"
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />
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

                {vacancy.branding_photo && (
                    <Image
                        src={`${END_POINT}${vacancy.branding_photo}`}
                        alt={vacancy.name ?? "Фото воркшопа"}
                        width={300}
                        height={200}
                        style={{ maxWidth: "300px", height: "auto" }}
                    />
                )}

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
                Сохранить
            </button>
        </div>
    )
}

export default function EditVacancy() {
    const router = useRouter()
    const dispatch = useDispatch()
    const { id } = useParams()
    const vacancy = useSelector((state) => state.vacancy.vacancy)

    useEffect(() => {
        dispatch(getVacancyById(id))
    }, [dispatch, id])

    const isCorrectVacancy =
        vacancy.id != null && String(vacancy.id) === String(id)

    return (
        <main>
            <Header />

            {isCorrectVacancy ? (
                <EditVacancyForm
                    key={String(vacancy.id)}
                    vacancy={vacancy}
                    router={router}
                    dispatch={dispatch}
                />
            ) : (
                <div className="container p7">
                    <p>Загрузка воркшопа...</p>
                </div>
            )}
        </main>
    )
}
