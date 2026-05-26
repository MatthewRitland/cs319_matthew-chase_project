export const addFavorite = async (entityType, entityId, entityName) => {
  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId")

  if (!token) {
    alert("You must log in to save favorites!"); // in case we decide to open up history or something w/o requiring log in...
    return false;
  }

  const memo = prompt("Adding to Dashboard! Would you like to add a memo?")

  try {
    const res = await fetch("http://127.0.0.1:8081/api/favorites", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-auth": token,
      },
      body: JSON.stringify({
        user_id: userId,
        entity_type: entityType,
        entity_id: entityId,
        entity_name: entityName,
        note: memo,
      }),
    });

    if (res.ok) {
      alert(`Successfully added to your Dashboard!`);
      return true;
    } else {
      const data = await res.json();
      alert(`Failed to add: ${data.message}`);
      return false;
    }
  } catch (err) {
    console.error("Error adding favorite:", err);
    alert("Server error occurred.");
    return false;
  }
};