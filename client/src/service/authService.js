const loginUser = async (userData) => {
  try {
    const response = await api.post("/auth/login", userData);

    // Save login state
    localStorage.setItem("isloggedIn", "true");

    // Save a flat, consistent patient object for later use.
    const normalizedPatient = normalizePatientPayload(response.data);
    localStorage.setItem("patient", JSON.stringify(normalizedPatient));

    return response.data;
  } catch (error) {
    if (error.response && error.response.data) {
      throw error.response.data;
    } else {
      throw { message: error.message || "Something went wrong" };
    }
  }
};