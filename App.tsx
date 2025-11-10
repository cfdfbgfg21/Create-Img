
import React from 'react';
import MainLayout from './components/layout/MainLayout';
import PromptForm from './components/image-generator/PromptForm';
import ImageDisplay from './components/image-generator/ImageDisplay';

const App: React.FC = () => {
  // In a real application with Supabase, you would initialize the auth listener here.
  // useEffect(() => {
  //   const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
  //     useImageStore.getState().setUserSession(session);
  //   });
  //   return () => subscription.unsubscribe();
  // }, []);

  return (
    <MainLayout>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 h-full">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg h-full">
          <PromptForm />
        </div>
        <div className="lg:col-span-3 bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg flex items-center justify-center h-full">
          <ImageDisplay />
        </div>
      </div>
    </MainLayout>
  );
};

export default App;
