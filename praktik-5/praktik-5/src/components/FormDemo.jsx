import React, { useState } from 'react';

const FormDemo = () => {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    password: '',
    usia: '',
    jurusan: '',
    semester: '1',
    newsletter: false,
    gender: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [touched, setTouched] = useState({});

  // Handle Input Change
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setFormData(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Clear error ketika user mulai mengetik
    if (errors[name]) {
      setErrors(prevErrors => ({
        ...prevErrors,
        [name]: ''
      }));
    }
  };

  // Handle Blur (ketika input kehilangan fokus)
  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched(prevTouched => ({
      ...prevTouched,
      [name]: true
    }));
  };

  // Validasi Form
  const validateForm = () => {
    const newErrors = {};

    // Validasi Nama
    if (!formData.nama.trim()) {
      newErrors.nama = 'Nama lengkap harus diisi!';
    } else if (formData.nama.trim().length < 2) {
      newErrors.nama = 'Nama minimal 2 karakter';
    }

    // Validasi Email
    if (!formData.email) {
      newErrors.email = 'Email harus diisi!';
    } else if (!/^[L-\s@L-]+\.[L-\s]+$/.test(formData.email)) {
      newErrors.email = 'Format email tidak valid';
    }

    // Validasi Password
    if (!formData.password) {
      newErrors.password = 'Password harus diisi!';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password minimal 6 karakter';
    }

    // Validasi Usia
    if (!formData.usia) {
      newErrors.usia = 'Usia harus diisi!';
    } else if (formData.usia < 17 || formData.usia > 60) {
      newErrors.usia = 'Usia harus antara 17 - 60 tahun';
    }

    // Validasi Jurusan
    if (!formData.jurusan) {
      newErrors.jurusan = 'Jurusan harus dipilih!';
    }

    // Validasi Gender
    if (!formData.gender) {
      newErrors.gender = 'Jenis kelamin harus dipilih!';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Form Submit
  const handleSubmit = (event) => {
    event.preventDefault();

    if (validateForm()) {
      console.log('Data form berhasil:', formData);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    }
  };

  // Reset Form
  const handleReset = () => {
    setFormData({
      nama: '',
      email: '',
      password: '',
      usia: '',
      jurusan: '',
      semester: '1',
      newsletter: false,
      gender: ''
    });
    setErrors({});
    setTouched({});
  };

  // Check jika field memiliki error dan sudah di-touch
  const hasError = (fieldName) => {
    return errors[fieldName] && touched[fieldName];
  };

  // Tambahkan return JSX/render di sini untuk melengkapi komponen
  return (
    <div>
      {/* Struktur form akan diletakkan di sini */}
    </div>
  );
};

export default FormDemo;