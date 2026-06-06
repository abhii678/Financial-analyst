import { useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    Bot,
    LayoutDashboard,
    PieChart,
    FileText,
    ShieldCheck,
    Database,
    Menu,
    X,
    LogOut
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import { ChatProvider } from '@/context/ChatContext';
import { GlobalAIChat } from '@/components/ai-analyst/GlobalAIChat';

interface LayoutProps {
    children: ReactNode;
}

const navItems = [
    { path: '/ai-analyst', label: 'AI Analyst', icon: Bot },
    { path: '/market', label: 'Market', icon: LayoutDashboard },
    { path: '/portfolio', label: 'Portfolio', icon: PieChart },
    { path: '/reports', label: 'Reports', icon: FileText },
    { path: '/safety', label: 'AI Safety', icon: ShieldCheck },
    { path: '/data', label: 'Data', icon: Database },
];

export function Layout({ children }: LayoutProps) {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [mobileOpen, setMobileOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <ChatProvider>
            <div className="min-h-screen bg-background flex">
                {/* Sidebar - Desktop (icon-only, Stitch style) */}
                <aside className="hidden md:flex w-20 flex-col items-center py-8 border-r border-slate-800 bg-[#101722] z-20">
                    {/* Logo */}
                    <div className="mb-10 text-[#2877f6]">
                        <div className="w-10 h-10 rounded-xl bg-[#2877f6]/10 flex items-center justify-center">
                            <span className="text-[#2877f6] font-black text-lg">D</span>
                        </div>
                    </div>

                    {/* Nav icons */}
                    <nav className="flex flex-col gap-3 flex-1 items-center">
                        {navItems.map((item) => {
                            const isActive = location.pathname.startsWith(item.path);
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    title={item.label}
                                    className={cn(
                                        "relative p-3 rounded-xl transition-all group",
                                        isActive
                                            ? "bg-[#2877f6]/10 text-[#2877f6]"
                                            : "text-slate-400 hover:text-[#2877f6] hover:bg-[#2877f6]/5"
                                    )}
                                >
                                    <Icon className="w-5 h-5" />
                                    {/* Active left-edge indicator */}
                                    {isActive && (
                                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#2877f6] rounded-r-full" />
                                    )}
                                    {/* Tooltip */}
                                    <div className="absolute left-full ml-3 px-2 py-1 bg-slate-800 text-white text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                                        {item.label}
                                    </div>
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Bottom: logout + avatar */}
                    <div className="mt-auto flex flex-col gap-4 items-center">
                        <button
                            onClick={handleLogout}
                            title="Logout"
                            className="p-3 rounded-xl text-slate-400 hover:text-[#2877f6] transition-all"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                        <div className="w-9 h-9 rounded-full bg-slate-700 ring-2 ring-[#2877f6]/20 flex items-center justify-center text-xs font-bold text-white">
                            {user?.full_name?.[0] || user?.email?.[0]?.toUpperCase() || 'U'}
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1 flex flex-col min-w-0">
                    <header className="md:hidden h-16 border-b flex items-center px-4 bg-card justify-between">
                        <h1 className="text-lg font-bold">Design OS</h1>
                        <Button variant="ghost" size="icon" onClick={() => setMobileOpen(!mobileOpen)}>
                            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </Button>
                    </header>

                    {/* Mobile Nav */}
                    {mobileOpen && (
                        <div className="md:hidden absolute top-16 left-0 right-0 bg-background border-b z-50 p-4 shadow-lg">
                            <nav className="space-y-1">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setMobileOpen(false)}
                                        className={cn(
                                            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                                            location.pathname.startsWith(item.path)
                                                ? "bg-primary text-primary-foreground"
                                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                        )}
                                    >
                                        <item.icon className="w-4 h-4" />
                                        {item.label}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    )}

                    <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
                        <div className="mx-auto max-w-7xl h-full">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
            <GlobalAIChat />
        </ChatProvider>
    );
}

export default Layout;

