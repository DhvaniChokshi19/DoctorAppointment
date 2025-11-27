

// api for adding doctor
const addDoctor = async (req, res) => {
    try {
        const { name, email, password, image, speciality, degree, experience, about, available, fee, address, date } = req.body;
        const imageFile = req.file;

        console.log({ name, email, password, image, speciality, degree, experience, about, available, fee, address, date }, imageFile);
    } catch (error) {

    }
}

export { addDoctor }