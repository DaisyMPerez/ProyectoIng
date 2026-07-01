
export async function updateVehicle(
  id: string,
  formData: FormData,
  token: string
) {
  const response = await fetch(`/api/vehicles/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to update vehicle");
  }

  return response.json();
}
