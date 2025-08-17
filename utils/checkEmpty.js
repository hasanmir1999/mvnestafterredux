export const checkEmpty = (formData) => {
    for (let key in formData) {
      if (!formData[key].trim()) {
        return true;
      }
    }
  };
