import SideNav from '@/app/ui/dashboard/sidenav';
 
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
        <aside className= "w-64 bg-white border-r">
      <div className="w-full flex-none md:w-64">
        <SideNav />
      </div>
      </aside>
      <main className="flex-1 p-4">
        {children}
      </main>
    </div>
  );
}