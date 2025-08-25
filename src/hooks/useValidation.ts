import { useState } from 'react';

interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

function useValidation<T>(initialValues: T, validate: (values: T) => Record<string, string>) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (name: keyof T, value: any) => {
    setValues({ ...values, [name]: value });
    setErrors({ ...errors, [name]: validate({ ...values, [name]: value })[name] || '' });
  };

  const validateForm = (): ValidationResult => {
    const validationErrors = validate(values);
    setErrors(validationErrors);
    return { isValid: Object.keys(validationErrors).length === 0, errors: validationErrors };
  };

  return { values, errors, handleChange, validateForm };
}

export default useValidation;