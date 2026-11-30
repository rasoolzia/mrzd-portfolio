import { useId } from 'react';

type Props = React.ComponentPropsWithRef<'input'>;

export const Input = ({ ref, ...props }: Props) => {
   const id = useId();
   return <input id={id} ref={ref} {...props} />;
};
