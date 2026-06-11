import { Redirect } from 'expo-router';

/** Legacy route — profile lives under tabs. */
export default function ProfileRedirect() {
  return <Redirect href="/(tabs)/profile" />;
}
