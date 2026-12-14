import { createContext, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { STUDENTS } from '../data/students.js';

const STUDENTS_STORAGE_KEY = 'student_dashboard_students_v1';
const FAVORITES_STORAGE_KEY = 'student_dashboard_favorites_v1';
const FETCH_DELAY_MS = 1500;

export const StudentContext = createContext({
  students: [],
  filteredStudents: [],
  displayedStudents: [],
  isLoading: true,
  searchQuery: '',
  setSearchQuery: () => {},
  sortBy: 'default',
  setSortBy: () => {},
  favoriteIds: [],
  toggleFavorite: () => {},
  addStudent: () => {},
  removeStudent: () => {},
});

/**
 * Returns a sorted copy of students based on the active sort option.
 */
function sortStudents(students, sortBy) {
  if (sortBy === 'name-asc') {
    return [...students].sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sortBy === 'gpa-desc') {
    return [...students].sort((a, b) => b.gpa - a.gpa);
  }
  return students;
}

/**
 * Reads an array safely from localStorage, returning fallback when missing or invalid.
 */
function readStoredArray(key, fallback) {
  if (typeof window === 'undefined') {
    return fallback;
  }
  const raw = window.localStorage.getItem(key);
  if (raw === null) {
    return fallback;
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

/**
 * Provides global student list, filtering, sorting, favorites, and localStorage persistence.
 */
export function StudentProvider({ children, initialStudents = STUDENTS }) {
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [favoriteIds, setFavoriteIds] = useState(() =>
    readStoredArray(FAVORITES_STORAGE_KEY, [])
  );

  // Rehydrate from localStorage (or default roster) after the simulated 1.5s fetch
  useEffect(() => {
    const timerId = setTimeout(() => {
      const loadedStudents = readStoredArray(STUDENTS_STORAGE_KEY, initialStudents);
      setStudents(loadedStudents);
      setIsLoading(false);
    }, FETCH_DELAY_MS);

    return () => clearTimeout(timerId);
  }, [initialStudents]);

  // Persist student records whenever they change after initial load
  useEffect(() => {
    if (isLoading || typeof window === 'undefined') {
      return;
    }
    window.localStorage.setItem(STUDENTS_STORAGE_KEY, JSON.stringify(students));
  }, [students, isLoading]);

  // Persist favorites and prune IDs of students no longer in the roster
  useEffect(() => {
    if (isLoading || typeof window === 'undefined') {
      return;
    }
    const validIds = new Set(students.map((student) => student.id));
    const prunedFavorites = favoriteIds.filter((id) => validIds.has(id));
    if (prunedFavorites.length !== favoriteIds.length) {
      setFavoriteIds(prunedFavorites);
      return;
    }
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds, students, isLoading]);

  function toggleFavorite(studentId) {
    setFavoriteIds((prevIds) =>
      prevIds.includes(studentId)
        ? prevIds.filter((id) => id !== studentId)
        : [...prevIds, studentId]
    );
  }

  function addStudent(newStudent) {
    setStudents((prevStudents) => {
      const avatarIndex = (prevStudents.length % 6) + 1;
      const record = {
        id: newStudent.id,
        name: newStudent.name,
        major: newStudent.major,
        gpa: newStudent.gpa,
        credits:
          typeof newStudent.credits === 'number'
            ? newStudent.credits
            : newStudent.courses.length * 3,
        avatar: newStudent.avatar || `/avatars/student-${avatarIndex}.svg`,
        courses: newStudent.courses || [],
      };
      return [...prevStudents, record];
    });
  }

  function removeStudent(studentId) {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== studentId)
    );
    setFavoriteIds((prevIds) => prevIds.filter((id) => id !== studentId));
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredStudents = students.filter((student) => {
    if (!normalizedQuery) {
      return true;
    }
    return (
      student.name.toLowerCase().includes(normalizedQuery) ||
      student.major.toLowerCase().includes(normalizedQuery)
    );
  });

  const displayedStudents = sortStudents(filteredStudents, sortBy);

  return (
    <StudentContext.Provider
      value={{
        students,
        filteredStudents,
        displayedStudents,
        isLoading,
        searchQuery,
        setSearchQuery,
        sortBy,
        setSortBy,
        favoriteIds,
        toggleFavorite,
        addStudent,
        removeStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

StudentProvider.propTypes = {
  children: PropTypes.node.isRequired,
  initialStudents: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      avatar: PropTypes.string.isRequired,
      gpa: PropTypes.number.isRequired,
      major: PropTypes.string.isRequired,
      credits: PropTypes.number,
      courses: PropTypes.arrayOf(
        PropTypes.shape({
          courseName: PropTypes.string.isRequired,
          color: PropTypes.string,
        })
      ),
    })
  ),
};
