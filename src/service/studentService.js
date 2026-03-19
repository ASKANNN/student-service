import * as repo from '../repository/studentRepository.js';


export const addStudent = async ({id, name, password}) => {
    if (await repo.findStudentById(id)) {
        return false;
    }
    await repo.createStudent({_id: id, name, password});
    return true;
}

export const findStudent = async (id) => {
    const student = await repo.findStudentById(id);
    return renameId(student);
}

export const deleteStudent = async (id) => {
    const student = await repo.deleteStudentById(id);
    return renameId(student);
}

export const updateStudent = async (id, data) => {
    const student = await repo.updateStudent(id, data);
    return renameId(student);
}

export const addScore = async (id, exam, score) => {
    const updated = await repo.updateStudentScore(id, exam, score);
    return !!updated;
}

export const findByName = async (name) => {
    const students = await repo.findStudentsByName(name);
    return students.map(renameId);
}

export const countByNames = async (names) => {
    return repo.countStudentsByName(names);
}

export const findByMinScore = async (exam, minScore) => {
    const students = await repo.findStudentsMinScore(exam, minScore);
    return students.map(renameId);
}

const renameId = (student) => {
    if (!student) return student;

    // Преобразование документа mongoose в простой объект, чтобы мы могли безопасно переименовывать поля.
    const obj = typeof student.toObject === 'function' ? student.toObject() : {...student};

    obj.id = obj._id != null ? String(obj._id) : undefined;
    delete obj._id;
    delete obj.password;

    if (obj.scores instanceof Map) {
        obj.scores = Object.fromEntries(obj.scores);
    }

    return obj;
};