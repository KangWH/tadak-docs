import { KeyboardDevicePicker } from "@/app/components/keyboardDevice";

export default function LayoutsSectionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {children}
      <KeyboardDevicePicker />
    </>
  );
}
