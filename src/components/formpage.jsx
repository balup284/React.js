import { useEffect, useState } from "react";

const initialFormState = {
  skillName: "",
  experience: "",
  proficiency: "",
  category: "",
  notes: ""
};

function FormPage() {
  const [skills, setSkills] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [editingSkill, setEditingSkill] = useState(null);

  useEffect(() => {
    if (editingSkill) {
      setForm(editingSkill);
    } else {
      setForm(initialFormState);
    }
  }, [editingSkill]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    debugger
    event.preventDefault();

    if (!form.skillName || !form.proficiency) {
      return;
    }

    if (editingSkill) {
      setSkills((currentSkills) =>
        currentSkills.map((skill) =>
          skill.id === editingSkill.id ? { ...form, id: editingSkill.id } : skill
        )
      );
      setEditingSkill(null);
    } else {
      setSkills((currentSkills) => [
        ...currentSkills,
        { ...form, id: Date.now() }
      ]);
      console.log(form)
    }

    setForm(initialFormState);
  };

  const handleEdit = (skill) => {
    setEditingSkill(skill);
  };

  const handleDelete = (id) => {
    setSkills((currentSkills) => currentSkills.filter((skill) => skill.id !== id));
    if (editingSkill?.id === id) {
      setEditingSkill(null);
    }
  };

  const handleCancel = () => {
    setEditingSkill(null);
  };

  return (
    <div style={{ maxWidth: "760px" }}>
      <section style={{ marginBottom: "24px", padding: "18px", border: "1px solid #ccc", borderRadius: "8px" }}>
        <h2>{editingSkill ? "Edit IT Skill" : "Add IT Skill"}</h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "12px" }}>
            <label style={{ display: "block", marginBottom: "6px" }}>Skill Name</label>
            <input
              type="text"
              name="skillName"
              value={form.skillName}
              onChange={handleChange}
              placeholder="e.g. React, Node.js, Docker"
              style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
            />
          </div>

          <div style={{ marginBottom: "12px" }}>
            <label style={{ display: "block", marginBottom: "6px" }}>Experience (years)</label>
            <input
              type="number"
              name="experience"
              value={form.experience}
              onChange={handleChange}
              min="0"
              placeholder="Enter years of experience"
              style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
            />
          </div>

          <div style={{ marginBottom: "12px" }}>
            <label style={{ display: "block", marginBottom: "6px" }}>Proficiency</label>
            <select
              name="proficiency"
              value={form.proficiency}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
            >
              <option value="">Select proficiency</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
          </div>

          <div style={{ marginBottom: "12px" }}>
            <label style={{ display: "block", marginBottom: "6px" }}>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
            >
              <option value="">Select category</option>
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="DevOps">DevOps</option>
              <option value="Database">Database</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div style={{ marginBottom: "16px" }}>
            <label style={{ display: "block", marginBottom: "6px" }}>Notes</label>
            <textarea
              name="notes"
              value={form.notes}
              onChange={handleChange}
              placeholder="Optional notes about the skill"
              rows="3"
              style={{ width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
            />
          </div>

          <div>
            <button
              type="submit"
              style={{ padding: "10px 16px", marginRight: "10px", borderRadius: "4px", border: "none", backgroundColor: "#007bff", color: "white", cursor: "pointer" }}
            >
              {editingSkill ? "Update Skill" : "Add Skill"}
            </button>
            {editingSkill && (
              <button
                type="button"
                onClick={handleCancel}
                style={{ padding: "10px 16px", borderRadius: "4px", border: "1px solid #ccc", backgroundColor: "white", cursor: "pointer" }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section>
        <h2>Saved IT Skills</h2>
        {skills.length === 0 ? (
          <p>No skills added yet. Use the form above to add a skill.</p>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ textAlign: "left", borderBottom: "2px solid #ddd", padding: "10px" }}>Skill</th>
                <th style={{ textAlign: "left", borderBottom: "2px solid #ddd", padding: "10px" }}>Experience</th>
                <th style={{ textAlign: "left", borderBottom: "2px solid #ddd", padding: "10px" }}>Proficiency</th>
                <th style={{ textAlign: "left", borderBottom: "2px solid #ddd", padding: "10px" }}>Category</th>
                <th style={{ textAlign: "left", borderBottom: "2px solid #ddd", padding: "10px" }}>Notes</th>
                <th style={{ textAlign: "left", borderBottom: "2px solid #ddd", padding: "10px" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {skills.map((skill) => (
                <tr key={skill.id}>
                  <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{skill.skillName}</td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{skill.experience || "0"}</td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{skill.proficiency}</td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{skill.category || "—"}</td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{skill.notes || "—"}</td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
                    <button
                      onClick={() => handleEdit(skill)}
                      style={{ marginRight: "8px", padding: "6px 12px", borderRadius: "4px", border: "none", backgroundColor: "#28a745", color: "white", cursor: "pointer" }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(skill.id)}
                      style={{ padding: "6px 12px", borderRadius: "4px", border: "none", backgroundColor: "#dc3545", color: "white", cursor: "pointer" }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default FormPage;
