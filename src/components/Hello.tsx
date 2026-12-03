import { currentUser } from '@clerk/nextjs/server';
import { Sponsors } from './Sponsors';

export const Hello = async () => {
  const user = await currentUser();

  return (
    <>
      <p>{`Hello ${user?.primaryEmailAddress?.emailAddress ?? ''}!`}</p>
      <Sponsors />
    </>
  );
};
