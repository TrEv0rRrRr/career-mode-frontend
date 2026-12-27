import type { ReactNode } from 'react';
import type { FieldValues, UseFormRegister } from 'react-hook-form';

interface SelectInputProps<T extends FieldValues> {
  register: UseFormRegister<T>;
  registerId: string;
  defOption: string;
  children: ReactNode;
}

const SelectInput = <T extends FieldValues>({
  register,
  registerId,
  defOption,
  children,
}: SelectInputProps<T>) => {
  return (
    <select
      {...register(`${registerId}` as import('react-hook-form').Path<T>)}
      className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary'
    >
      <option value=''>{defOption}</option>
      {children}
    </select>
  );
};

export default SelectInput;
