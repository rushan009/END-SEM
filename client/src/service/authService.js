import api from "./api";

const normalizePatientPayload = (payload) => {
  if (!payload || typeof payload !== "object") return {};
  const candidate =
    payload.data && typeof payload.data === "object" ? payload.data : payload;

  return {
    _id: candidate._id || candidate.userId || candidate.id || null,
    id: candidate.id || candidate.userId || candidate._id || null,
    fullName: candidate.fullName || "",
    email: candidate.email || "",
    phone: candidate.phone || "",
    role: candidate.role || "patient",
  };
};

// Turns an axios error into the plain object the hooks expect
const toApiError = (error) => {
  if (error.response && error.response.data) {
    return error.response.data;
  }
  return { message: error.message || "Something went wrong" };
};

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
    throw toApiError(error);
  }
};

const registerUser = async (userData) => {
  try {
    const response = await api.post("/auth/register", userData);
    return response.data;
  } catch (error) {
    throw toApiError(error);
  }
};

export { loginUser, registerUser };
