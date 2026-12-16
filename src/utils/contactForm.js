export const initialContact = {
  name: '',
  email: '',
  message: '',
  errors: {},
  status: 'idle',
};

export function validateField(name, value) {
  if (name === 'name' && !value.trim()) {
    return 'Please enter your name.';
  }

  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    return 'Enter a valid email address.';
  }

  if (name === 'message' && value.trim().length < 10) {
    return 'Please enter at least 10 characters.';
  }

  return '';
}

export function validateForm(values) {
  return {
    name: validateField('name', values.name),
    email: validateField('email', values.email),
    message: validateField('message', values.message),
  };
}

export function contactReducer(state, action) {
  switch (action.type) {
    case 'field':
      return {
        ...state,
        [action.name]: action.value,
        errors: {
          ...state.errors,
          [action.name]: validateField(action.name, action.value),
        },
        status: 'idle',
      };
    case 'validate':
      return { ...state, errors: validateForm(state), status: 'idle' };
    case 'status':
      return { ...state, status: action.value };
    case 'reset':
      return { ...initialContact, errors: {} };
    default:
      return state;
  }
}
