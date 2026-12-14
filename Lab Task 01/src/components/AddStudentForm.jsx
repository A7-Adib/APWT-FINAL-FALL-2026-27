import { useContext, useEffect, useId, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { StudentContext } from '../context/StudentContext.jsx';

const COURSE_COLORS = ['blue', 'emerald', 'amber', 'purple', 'rose', 'teal'];

const INITIAL_VALUES = {
  name: '',
  id: '',
  major: '',
  gpa: '',
  courses: '',
};

/**
 * Validates all registration form fields against the dashboard rules.
 */
function validateFields(values, existingStudents) {
  const errors = {};
  const trimmedName = values.name.trim();
  const trimmedId = values.id.trim();
  const trimmedMajor = values.major.trim();
  const trimmedGpa = values.gpa.trim();

  if (!trimmedName) {
    errors.name = 'Full name is required.';
  }

  if (!trimmedId) {
    errors.id = 'Student ID is required.';
  } else if (!/^\d{2}-\d{5}-\d$/.test(trimmedId)) {
    errors.id = 'Student ID must match the XX-XXXXX-X format (e.g., 23-51311-1).';
  } else if (existingStudents.some((student) => student.id === trimmedId)) {
    errors.id = 'A student with this ID already exists.';
  }

  if (!trimmedMajor) {
    errors.major = 'Major is required.';
  }

  if (!trimmedGpa) {
    errors.gpa = 'GPA is required.';
  } else if (!/^-?\d+(\.\d+)?$/.test(trimmedGpa)) {
    errors.gpa = 'Enter a valid numeric GPA (e.g., 3.75).';
  } else {
    const numericGpa = Number(trimmedGpa);
    if (numericGpa < 0 || numericGpa > 4.0) {
      errors.gpa = 'GPA must be between 0.0 and 4.0.';
    }
  }

  return errors;
}

/**
 * Parses comma-separated course names into CourseTag objects.
 */
function parseCourses(rawCourses) {
  const seen = new Set();
  return rawCourses
    .split(',')
    .map((item) => item.trim())
    .filter((item) => {
      if (!item || seen.has(item.toLowerCase())) {
        return false;
      }
      seen.add(item.toLowerCase());
      return true;
    })
    .map((courseName, index) => ({
      courseName,
      color: COURSE_COLORS[index % COURSE_COLORS.length],
    }));
}

/**
 * Validated form for registering a new student into StudentContext.
 */
export default function AddStudentForm({ title = 'Add New Student' }) {
  const { students, addStudent } = useContext(StudentContext);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const baseId = useId();
  const headingId = `${baseId}-heading`;
  const nameRef = useRef(null);
  const idRef = useRef(null);
  const majorRef = useRef(null);
  const gpaRef = useRef(null);

  // Auto-dismiss success notification after 3 seconds
  useEffect(() => {
    if (!successMessage) {
      return undefined;
    }
    const timerId = setTimeout(() => {
      setSuccessMessage('');
    }, 3000);

    return () => clearTimeout(timerId);
  }, [successMessage]);

  function handleChange(event) {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (errors[name]) {
      const nextErrors = validateFields(nextValues, students);
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: nextErrors[name],
      }));
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    if (!values[name].trim() && !errors[name]) {
      return;
    }
    const nextErrors = validateFields(values, students);
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: nextErrors[name],
    }));
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setErrors({});
  }

  function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validateFields(values, students);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);

      const firstInvalidRef = [
        ['name', nameRef],
        ['id', idRef],
        ['major', majorRef],
        ['gpa', gpaRef],
      ].find(([field]) => Boolean(validationErrors[field]));

      if (firstInvalidRef && firstInvalidRef[1].current) {
        firstInvalidRef[1].current.focus();
      }
      return;
    }

    const parsedCourses = parseCourses(values.courses);
    const trimmedName = values.name.trim();

    addStudent({
      name: trimmedName,
      id: values.id.trim(),
      major: values.major.trim(),
      gpa: Number(Number(values.gpa.trim()).toFixed(2)),
      courses: parsedCourses,
    });

    handleReset();
    setSuccessMessage(`Added "${trimmedName}" to the student roster.`);
  }

  return (
    <section id="register" className="registration-section" aria-labelledby={headingId}>
      <div>
        <h2 id={headingId} className="section-heading">
          {title}
        </h2>
        <p className="section-subtitle">
          Register an undergraduate student to update the dashboard immediately.
        </p>
      </div>

      {successMessage && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span className="toast-banner__content">{successMessage}</span>
          <button
            type="button"
            className="toast-banner__dismiss"
            onClick={() => setSuccessMessage('')}
            aria-label="Dismiss notification"
          >
            Dismiss
          </button>
        </div>
      )}

      <form
        className="student-form"
        aria-labelledby={headingId}
        noValidate
        onSubmit={handleSubmit}
      >
        <div className="student-form__grid">
          <div className="form-field">
            <label className="form-field__label" htmlFor={`${baseId}-name`}>
              Full Name <span className="form-field__required" aria-hidden="true">*</span>
            </label>
            <input
              ref={nameRef}
              id={`${baseId}-name`}
              name="name"
              type="text"
              className="form-field__input"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., Zara Ahmed"
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
            />
            {errors.name && (
              <p id={`${baseId}-name-err`} className="form-field__error">
                {errors.name}
              </p>
            )}
          </div>

          <div className="form-field">
            <label className="form-field__label" htmlFor={`${baseId}-id`}>
              Student ID <span className="form-field__required" aria-hidden="true">*</span>
            </label>
            <input
              ref={idRef}
              id={`${baseId}-id`}
              name="id"
              type="text"
              inputMode="text"
              className="form-field__input"
              value={values.id}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., 23-51311-1"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              required
              aria-invalid={Boolean(errors.id)}
              aria-describedby={
                errors.id ? `${baseId}-id-err` : `${baseId}-id-hint`
              }
            />
            <p id={`${baseId}-id-hint`} className="form-field__hint">
              Unique student ID in XX-XXXXX-X format (e.g., 23-51311-1).
            </p>
            {errors.id && (
              <p id={`${baseId}-id-err`} className="form-field__error">
                {errors.id}
              </p>
            )}
          </div>

          <div className="form-field">
            <label className="form-field__label" htmlFor={`${baseId}-major`}>
              Major <span className="form-field__required" aria-hidden="true">*</span>
            </label>
            <input
              ref={majorRef}
              id={`${baseId}-major`}
              name="major"
              type="text"
              className="form-field__input"
              value={values.major}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., Computer Science"
              required
              aria-invalid={Boolean(errors.major)}
              aria-describedby={errors.major ? `${baseId}-major-err` : undefined}
            />
            {errors.major && (
              <p id={`${baseId}-major-err`} className="form-field__error">
                {errors.major}
              </p>
            )}
          </div>

          <div className="form-field">
            <label className="form-field__label" htmlFor={`${baseId}-gpa`}>
              GPA (0.0 – 4.0){' '}
              <span className="form-field__required" aria-hidden="true">*</span>
            </label>
            <input
              ref={gpaRef}
              id={`${baseId}-gpa`}
              name="gpa"
              type="text"
              inputMode="decimal"
              className="form-field__input"
              value={values.gpa}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g., 3.85"
              required
              aria-invalid={Boolean(errors.gpa)}
              aria-describedby={errors.gpa ? `${baseId}-gpa-err` : undefined}
            />
            {errors.gpa && (
              <p id={`${baseId}-gpa-err`} className="form-field__error">
                {errors.gpa}
              </p>
            )}
          </div>

          <div className="form-field form-field--wide">
            <label className="form-field__label" htmlFor={`${baseId}-courses`}>
              Courses (comma-separated)
            </label>
            <input
              id={`${baseId}-courses`}
              name="courses"
              type="text"
              className="form-field__input"
              value={values.courses}
              onChange={handleChange}
              placeholder="e.g., Adv. Web Tech, Database Systems, Algorithms"
              aria-describedby={`${baseId}-courses-hint`}
            />
            <p id={`${baseId}-courses-hint`} className="form-field__hint">
              Separate multiple courses with commas. Credits default to 3 per course.
            </p>
          </div>
        </div>

        <div className="student-form__actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={handleReset}
          >
            Reset Form
          </button>
          <button type="submit" className="btn-primary">
            Add Student
          </button>
        </div>
      </form>
    </section>
  );
}

AddStudentForm.propTypes = {
  title: PropTypes.string,
};
