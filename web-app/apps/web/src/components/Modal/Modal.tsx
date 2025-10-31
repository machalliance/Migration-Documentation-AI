import {
  Modal as MantineModal,
  type ModalProps as MantineModalProps,
} from '@mantine/core';

type ModalProps = MantineModalProps;

export function Modal({ children, ...otherProps }: ModalProps) {
  return <MantineModal {...otherProps}>{children}</MantineModal>;
}
