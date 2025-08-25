import { useState } from 'react';

function useToggle(initialValue: boolean = false): [boolean, () => void] {
  const [value, setValue] = useState<boolean>(initialValue);

  const toggleValue = () => setValue((currentValue) => !currentValue);

  return [value, toggleValue];
}

export default useToggle;