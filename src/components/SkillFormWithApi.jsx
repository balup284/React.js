import { useEffect, useState } from "react";

const API_BASE = "https://jsonplaceholder.typicode.com/posts";

const initialForm = {
    skillName: "",
    experience: "",
    proficiency: "",
    category: "",
    notes: ""
};

const proficiencyOptions = ["Beginner", "Intermediate", "Advanced", "Expert"];
const categoryOptions = ["Frontend", "Backend", "DevOps", "Database", "Other"];

function SkillFormWithApi() {
    const [skills, setSkills] = useState([]);
    const [form, setForm] = useState(initialForm);
    const [editingSkill, setEditingSkill] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        debugger
        setLoading(true);
        fetch(`${API_BASE}?_limit=5`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Could not load sample data.");
                }
                return response.json();
            })
            .then((data) => {
                const sampleSkills = data.map((item) => ({
                    id: item.id,
                    skillName: item.title.substring(0, 24),
                    experience: `${((item.userId - 1) % 5) + 1}`,
                    proficiency: proficiencyOptions[(item.userId - 1) % proficiencyOptions.length],
                    category: categoryOptions[(item.id - 1) % categoryOptions.length],
                    notes: item.body.substring(0, 80)
                }));
                setSkills(sampleSkills);
            })
            .catch((fetchError) => {
                setError(fetchError.message || "Failed to load sample data.");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    useEffect(() => {
        if (editingSkill) {
            setForm(editingSkill);
        } else {
            setForm(initialForm);
        }
    }, [editingSkill]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((current) => ({ ...current, [name]: value }));
    };

    const saveSkill = async (method, url, payload) => {
        debugger
        const response = await fetch(url, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
        });
        if (!response.ok) {
            throw new Error("API request failed.");
        }
        return response.json();
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!form.skillName.trim() || !form.proficiency) {
            setError("Please provide at least a skill name and proficiency.");
            return;
        }

        setLoading(true);

        try {
            if (editingSkill) {
                await saveSkill("PUT", `${API_BASE}/${editingSkill.id}`, {
                    title: form.skillName,
                    body: form.notes,
                    userId: 1
                });
                setSkills((currentSkills) =>
                    currentSkills.map((skill) =>
                        skill.id === editingSkill.id ? { ...form, id: editingSkill.id } : skill
                    )
                );
                setEditingSkill(null);
            } else {
                const created = await saveSkill("POST", API_BASE, {
                    title: form.skillName,
                    body: form.notes,
                    userId: 1
                });
                setSkills((currentSkills) => [
                    { ...form, id: created.id || Date.now() },
                    ...currentSkills
                ]);
            }
            setForm(initialForm);
        } catch (submitError) {
            setError(submitError.message || "Unable to save skill.");
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (skill) => {
        setEditingSkill(skill);
    };

    const handleDelete = async (id) => {
        debugger
        setError("");
        setLoading(true);
        try {
            const response = await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
            if (!response.ok) {
                throw new Error("Delete failed.");
            }
            setSkills((currentSkills) => currentSkills.filter((skill) => skill.id !== id));
            if (editingSkill?.id === id) {
                setEditingSkill(null);
            }
        } catch (deleteError) {
            setError(deleteError.message || "Unable to delete skill.");
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = () => {
        setEditingSkill(null);
    };

    return (
        <div style={{ maxWidth: "780px" }}>
            <section style={{ marginBottom: "24px", padding: "20px", border: "1px solid #ddd", borderRadius: "10px", backgroundColor: "#fafafa" }}>
                <h2 style={{ marginTop: 0 }}>{editingSkill ? "Edit IT Skill" : "Add IT Skill"}</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ display: "grid", gap: "14px" }}>
                        <label style={{ display: "block" }}>
                            Skill Name
                            <input
                                name="skillName"
                                value={form.skillName}
                                onChange={handleChange}
                                placeholder="e.g. React, Node.js, Docker"
                                style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc", marginTop: "6px" }}
                            />
                        </label>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                            <label style={{ display: "block" }}>
                                Experience (years)
                                <input
                                    type="number"
                                    name="experience"
                                    value={form.experience}
                                    onChange={handleChange}
                                    min="0"
                                    placeholder="0"
                                    style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc", marginTop: "6px" }}
                                />
                            </label>
                            <label style={{ display: "block" }}>
                                Proficiency
                                <select
                                    name="proficiency"
                                    value={form.proficiency}
                                    onChange={handleChange}
                                    style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc", marginTop: "6px" }}
                                >
                                    <option value="">Select proficiency</option>
                                    {proficiencyOptions.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </div>

                        <label style={{ display: "block" }}>
                            Category
                            <select
                                name="category"
                                value={form.category}
                                onChange={handleChange}
                                style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc", marginTop: "6px" }}
                            >
                                <option value="">Select category</option>
                                {categoryOptions.map((option) => (
                                    <option key={option} value={option}>
                                        {option}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label style={{ display: "block" }}>
                            Notes
                            <textarea
                                name="notes"
                                value={form.notes}
                                onChange={handleChange}
                                placeholder="Optional details about the skill"
                                rows="4"
                                style={{ width: "100%", padding: "10px", borderRadius: "6px", border: "1px solid #ccc", marginTop: "6px" }}
                            />
                        </label>
                    </div>

                    <div style={{ marginTop: "18px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
                        <button
                            type="submit"
                            disabled={loading}
                            style={{ padding: "12px 20px", borderRadius: "6px", border: "none", backgroundColor: "#007bff", color: "white", cursor: loading ? "not-allowed" : "pointer" }}
                        >
                            {editingSkill ? "Update Skill" : "Add Skill"}
                        </button>
                        {editingSkill && (
                            <button
                                type="button"
                                onClick={handleCancel}
                                disabled={loading}
                                style={{ padding: "12px 20px", borderRadius: "6px", border: "1px solid #ccc", backgroundColor: "white", cursor: loading ? "not-allowed" : "pointer" }}
                            >
                                Cancel
                            </button>
                        )}
                    </div>

                    {error && <p style={{ color: "#c00", marginTop: "14px" }}>{error}</p>}
                    {loading && <p style={{ marginTop: "14px" }}>Working with the sample API...</p>}
                </form>
            </section>

            <section>
                <h2 style={{ marginTop: 0 }}>Saved IT Skills</h2>
                {skills.length === 0 ? (
                    <p>No sample skills loaded yet.</p>
                ) : (
                    <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "680px" }}>
                            <thead>
                                <tr>
                                    <th style={{ textAlign: "left", borderBottom: "2px solid #ddd", padding: "12px" }}>Skill</th>
                                    <th style={{ textAlign: "left", borderBottom: "2px solid #ddd", padding: "12px" }}>Experience</th>
                                    <th style={{ textAlign: "left", borderBottom: "2px solid #ddd", padding: "12px" }}>Proficiency</th>
                                    <th style={{ textAlign: "left", borderBottom: "2px solid #ddd", padding: "12px" }}>Category</th>
                                    <th style={{ textAlign: "left", borderBottom: "2px solid #ddd", padding: "12px" }}>Notes</th>
                                    <th style={{ textAlign: "left", borderBottom: "2px solid #ddd", padding: "12px" }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {skills.map((skill) => (
                                    <tr key={skill.id}>
                                        <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>{skill.skillName}</td>
                                        <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>{skill.experience || "0"}</td>
                                        <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>{skill.proficiency}</td>
                                        <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>{skill.category || "—"}</td>
                                        <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>{skill.notes || "—"}</td>
                                        <td style={{ padding: "12px", borderBottom: "1px solid #eee" }}>
                                            <button
                                                onClick={() => handleEdit(skill)}
                                                disabled={loading}
                                                style={{ marginRight: "10px", padding: "8px 12px", borderRadius: "6px", border: "none", backgroundColor: "#28a745", color: "white", cursor: loading ? "not-allowed" : "pointer" }}
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(skill.id)}
                                                disabled={loading}
                                                style={{ padding: "8px 12px", borderRadius: "6px", border: "none", backgroundColor: "#dc3545", color: "white", cursor: loading ? "not-allowed" : "pointer" }}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
}

export default SkillFormWithApi;
