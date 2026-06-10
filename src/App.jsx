import React, { useState, useMemo } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { SearchInput } from './components/SearchInput';
import { TabGroup } from './components/TabGroup';
import { EventCard } from './components/EventCard';
import { Pagination } from './components/Pagination';
import { CreateEventPage } from './pages/CreateEventPage';
import { CommunityPostsPage } from './pages/CommunityPostsPage';
import { CommunityCommentsPage } from './pages/CommunityCommentsPage';
import { EventOverviewPage } from './pages/EventOverviewPage';
import eventBanner from './assets/event_banner.png';

// Mock Events Data
const MOCK_EVENTS = [
  {
    id: 1,
    title: 'Nhà Hát Kịch IDECAF: NGƯỜI LẠ NGƯỜI THƯƠNG RỒI NGƯỜI DƯNG',
    items: [
      { id: 1, icon: 'calendar', content: '20:00, Thứ 7, 01 tháng 04, 2023' },
      {
        id: 2,
        icon: 'location-pin',
        content: (
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-brand-400">Cung thể thao Quần Ngựa</span>
            <span className="text-2xs text-slate-500 mt-0.5">30 Văn Cao, Liễu Giai, Ba Đình, Hà Nội</span>
          </div>
        ),
      },
    ],
    imageSrc: eventBanner,
    tab: 'upcoming',
    status: 'brand',
    statusLabel: 'Sắp tới',
  },
  {
    id: 2,
    title: 'Đại nhạc hội Ticketbox Soundwave 2026',
    items: [
      { id: 1, icon: 'calendar', content: '19:00, Thứ 7, 12 tháng 09, 2026' },
      {
        id: 2,
        icon: 'location-pin',
        content: (
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-brand-400">Sân vận động Quân khu 7</span>
            <span className="text-2xs text-slate-500 mt-0.5">202 Hoàng Văn Thụ, Phú Nhuận, TP. Hồ Chí Minh</span>
          </div>
        ),
      },
    ],
    imageSrc: eventBanner,
    tab: 'upcoming',
    status: 'brand',
    statusLabel: 'Sắp tới',
  },
  {
    id: 3,
    title: 'Hài kịch IDECAF: Cậu Đồng',
    items: [
      { id: 1, icon: 'calendar', content: '20:00, Thứ 6, 12 tháng 05, 2023' },
      {
        id: 2,
        icon: 'location-pin',
        content: (
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-brand-400">Nhà hát Bến Thành</span>
            <span className="text-2xs text-slate-500 mt-0.5">6 Mạc Đĩnh Chi, Bến Nghé, Quận 1, TP. Hồ Chí Minh</span>
          </div>
        ),
      },
    ],
    imageSrc: eventBanner,
    tab: 'past',
    status: 'gray',
    statusLabel: 'Đã qua',
  },
  {
    id: 4,
    title: 'Đêm nhạc Jazz: Moonlight Melody',
    items: [
      { id: 1, icon: 'calendar', content: '20:30, Thứ Sáu, 21 tháng 08, 2026' },
      {
        id: 2,
        icon: 'location-pin',
        content: (
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-brand-400">Nhà hát kịch IDECAF</span>
            <span className="text-2xs text-slate-500 mt-0.5">28 Lê Thánh Tôn, Bến Nghé, Quận 1, TP. Hồ Chí Minh</span>
          </div>
        ),
      },
    ],
    imageSrc: eventBanner,
    tab: 'pending',
    status: 'yellow',
    statusLabel: 'Chờ duyệt',
  },
  {
    id: 5,
    title: 'Giải chạy marathon Ticketbox Run 2026',
    items: [
      { id: 1, icon: 'calendar', content: '05:00, Chủ Nhật, 18 tháng 10, 2026' },
      {
        id: 2,
        icon: 'location-pin',
        content: (
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-brand-400">Hồ Hoàn Kiếm</span>
            <span className="text-2xs text-slate-500 mt-0.5">Tràng Tiền, Hoàn Kiếm, Hà Nội</span>
          </div>
        ),
      },
    ],
    imageSrc: eventBanner,
    tab: 'draft',
    status: 'gray',
    statusLabel: 'Nháp',
  },
];

const getSidebarItems = (lang) => [
  {
    id: 'events',
    label: lang === 'Vie' ? 'Sự kiện của tôi' : 'My events',
    icon: 'calendar-star',
  },
  {
    id: 'community',
    label: lang === 'Vie' ? 'Cộng đồng' : 'Community',
    icon: 'users',
    subItems: [
      { id: 'posts', label: lang === 'Vie' ? 'Bài đăng' : 'Posts' },
      { id: 'comments', label: lang === 'Vie' ? 'Bình luận' : 'Comments' },
    ],
  },
  {
    id: 'reports',
    label: lang === 'Vie' ? 'Quản lý báo cáo' : 'Reports',
    icon: 'folder',
    badgeCount: 3,
  },
  {
    id: 'terms',
    label: lang === 'Vie' ? 'Điều khoản ban tổ chức' : 'Terms',
    icon: 'file',
  },
];

const getEventSidebarItems = (lang) => [
  {
    id: 'back',
    label: lang === 'Vie' ? 'Về trang trước' : 'Back to previous',
    icon: 'arrow-left',
  },
  {
    id: 'overview',
    label: lang === 'Vie' ? 'Tổng quan' : 'Overview',
    icon: 'chart-pie',
    subItems: [
      { id: 'revenue', label: lang === 'Vie' ? 'Doanh thu' : 'Revenue' },
    ],
  },
  {
    id: 'traffic',
    label: lang === 'Vie' ? 'Lượt truy cập' : 'Traffic',
    icon: 'magnifying-glass',
    subItems: [],
  },
  {
    id: 'audience',
    label: lang === 'Vie' ? 'Người dùng' : 'Audience',
    icon: 'person-circle',
    subItems: [],
  },
  {
    id: 'showings',
    label: lang === 'Vie' ? 'Suất diễn' : 'Showtimes',
    icon: 'calendar-star',
  },
  {
    id: 'marketing',
    label: lang === 'Vie' ? 'Marketing' : 'Marketing',
    icon: 'chat-bubble',
  },
  {
    id: 'members',
    label: lang === 'Vie' ? 'Thành viên' : 'Members',
    icon: 'user-plus',
  },
  {
    id: 'edit',
    label: lang === 'Vie' ? 'Chỉnh sửa' : 'Edit',
    icon: 'pencil-paper',
  },
];

const TABS = [
  { id: 'upcoming', label: 'Sắp tới' },
  { id: 'past', label: 'Đã qua' },
  { id: 'pending', label: 'Chờ duyệt' },
  { id: 'draft', label: 'Nháp', count: 1 },
];

function App() {
  // Navigation & UI States
  const [activeNav, setActiveNav] = useState('events');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [language, setLanguage] = useState('Vie');
  const [activeTab, setActiveTab] = useState('upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [view, setView] = useState('events'); // 'events' | 'create_event'
  const [selectedPostForComments, setSelectedPostForComments] = useState(null);
  const [selectedEventForOverview, setSelectedEventForOverview] = useState(null);

  // User Profile Info
  const user = {
    name: 'Nguyễn Văn Thuật',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
  };

  const sidebarItems = useMemo(() => {
    if (selectedEventForOverview) {
      return getEventSidebarItems(language);
    }
    return getSidebarItems(language);
  }, [language, selectedEventForOverview]);

  // Filter events by selected Tab and Search Query
  const filteredEvents = useMemo(() => {
    return MOCK_EVENTS.filter((event) => {
      const matchesTab = event.tab === activeTab;
      const matchesQuery = event.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesTab && matchesQuery;
    });
  }, [activeTab, searchQuery]);

  // Page title mapping based on selected Sidebar navigation item
  const pageTitle = useMemo(() => {
    if (selectedEventForOverview) {
      return selectedEventForOverview.title;
    }
    for (const item of sidebarItems) {
      if (item.id === activeNav) return item.label;
      if (item.subItems) {
        const sub = item.subItems.find((s) => s.id === activeNav);
        if (sub) return sub.label;
      }
    }
    return language === 'Vie' ? 'Sự kiện của tôi' : 'My events';
  }, [activeNav, sidebarItems, language, selectedEventForOverview]);

  const handleAction = (type, eventTitle) => {
    alert(`Đang truy cập tính năng "${type}" của sự kiện:\n"${eventTitle}"`);
  };

  const handleCreateEvent = () => {
    setView('create_event');
  };

  return (
    <div className="flex h-screen bg-dark-bg text-slate-100 overflow-hidden font-sans relative">
      {/* Mobile Sidebar backdrop overlay */}
      {isMobileSidebarOpen && (
        <div
          onClick={() => setIsMobileSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-30 md:hidden"
        />
      )}

      {/* Sidebar Navigation */}
      <Sidebar
        items={sidebarItems}
        activeItem={activeNav}
        onItemSelect={(id) => {
          if (id === 'back') {
            setSelectedEventForOverview(null);
            setActiveNav('events');
          } else {
            setActiveNav(id);
          }
          setView('events'); // Go back to normal lists on navigation
          setIsMobileSidebarOpen(false); // close drawer on nav selection
          setCurrentPage(1); // reset page on nav change
          if (id !== 'comments') {
            setSelectedPostForComments(null);
          }
        }}
        isCollapsed={isSidebarCollapsed}
        onCollapseToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        language={language}
        onLanguageChange={setLanguage}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
      />

      {/* Main Panel Area */}
      <div className="flex flex-col flex-grow overflow-hidden">
        {/* Top Navbar Header */}
        <Header
          title={pageTitle}
          onCreateEvent={view === 'events' && activeNav === 'events' ? handleCreateEvent : undefined}
          onMenuToggle={() => setIsMobileSidebarOpen(true)}
          user={user}
        />

        {/* Content body wrapper */}
        {view === 'create_event' ? (
          <CreateEventPage
            language={language}
            onBack={() => setView('events')}
            onSave={(data) => {
              console.log('Saved draft:', data);
              const msg = language === 'Vie' 
                ? `Đã lưu bản nháp thành công!\n- Tiêu đề: ${data.eventTitle || '(Chưa nhập)'}\n- Số suất diễn: ${data.showings?.length || 0}`
                : `Draft saved successfully!\n- Title: ${data.eventTitle || '(None)'}\n- Showtimes: ${data.showings?.length || 0}`;
              alert(msg);
              setView('events');
            }}
            onContinue={(data) => {
              console.log('Completed event config:', data);
              const totalTickets = data.showings?.reduce((sum, s) => sum + s.ticketTypes.length, 0) || 0;
              const msg = language === 'Vie'
                ? `Tạo sự kiện thành công!\n- Tiêu đề: ${data.eventTitle}\n- Số suất diễn: ${data.showings?.length || 0}\n- Tổng số loại vé: ${totalTickets}`
                : `Event created successfully!\n- Title: ${data.eventTitle}\n- Showtimes: ${data.showings?.length || 0}\n- Total ticket types: ${totalTickets}`;
              alert(msg);
              setView('events');
            }}
          />
        ) : activeNav === 'revenue' ? (
          <EventOverviewPage language={language} />
        ) : activeNav === 'events' ? (
          <main className="flex-grow p-6 overflow-y-auto space-y-6 flex flex-col">
            {/* Filter toolbar block */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <SearchInput
                placeholder="Tìm kiếm sự kiện của bạn..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onSearch={(val) => setSearchQuery(val)}
                onClear={() => setSearchQuery('')}
              />
              <TabGroup
                tabs={TABS}
                activeTab={activeTab}
                onChange={(id) => {
                  setActiveTab(id);
                  setCurrentPage(1); // reset page on tab switch
                }}
              />
            </div>

            {/* Event list display Grid */}
            {filteredEvents.length > 0 ? (
              <div className="flex flex-col gap-5">
                {filteredEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    title={event.title}
                    items={event.items}
                    imageSrc={event.imageSrc}
                    status={event.status}
                    statusLabel={event.statusLabel}
                    onAction={(type) => handleAction(type, event.title)}
                    actions={[
                      { 
                        id: 'overview', 
                        icon: 'chart-pie', 
                        label: 'Tổng quan', 
                        onClick: () => {
                          setSelectedEventForOverview(event);
                          setActiveNav('revenue');
                        }
                      },
                      { 
                        id: 'members', 
                        icon: 'person', 
                        label: 'Thành viên', 
                        onClick: () => alert(`[onClick] Đang xem Thành viên của sự kiện: "${event.title}"`)
                      },
                      { 
                        id: 'orders', 
                        icon: 'receipt-list', 
                        label: 'Đơn hàng', 
                        onClick: () => alert(`[onClick] Đang xem Đơn hàng của sự kiện: "${event.title}"`)
                      },
                      { 
                        id: 'lock', 
                        icon: 'pencil-paper', 
                        label: 'Khoá ghế / Đặt vé mời', 
                        disabled: event.tab === 'past', // Vô hiệu hóa nút khoá ghế nếu sự kiện đã qua
                        onClick: () => alert(`[onClick] Thiết lập Khóa ghế & Vé mời cho: "${event.title}"`)
                      },
                      { 
                        id: 'edit', 
                        icon: 'pencil-paper', 
                        label: 'Chỉnh sửa', 
                        className: 'text-brand-400 hover:text-brand-200 hover:bg-slate-800/50', // Highlight màu xanh nổi bật cho nút Edit
                        onClick: () => alert(`[onClick] Mở màn hình Chỉnh sửa sự kiện: "${event.title}"`)
                      },
                    ]}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center p-12 bg-dark-card border border-slate-800 rounded-2xl text-center flex-grow">
                <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-slate-500 mb-4">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h4 className="text-base font-bold text-slate-300">Không tìm thấy kết quả</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-xs">
                  Không tìm thấy sự kiện nào khớp với bộ lọc hoặc từ khóa tìm kiếm của bạn.
                </p>
              </div>
            )}

            {/* Pagination Controls */}
            {filteredEvents.length > 0 && (
              <div className="flex justify-center pt-4 mt-auto">
                <Pagination
                  currentPage={currentPage}
                  totalPages={3}
                  onPageChange={(p) => setCurrentPage(p)}
                />
              </div>
            )}
          </main>
        ) : activeNav === 'posts' ? (
          <CommunityPostsPage
            language={language}
            onGoToComments={(post) => {
              setSelectedPostForComments(post);
              setActiveNav('comments');
            }}
          />
        ) : activeNav === 'comments' ? (
          <CommunityCommentsPage
            language={language}
            selectedPost={selectedPostForComments}
            onBackToPosts={() => {
              setSelectedPostForComments(null);
              setActiveNav('posts');
            }}
          />
        ) : (
          <main className="flex-grow p-12 overflow-y-auto flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-brand-400 mb-6 shadow-xl">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-100">Tính năng đang phát triển</h3>
            <p className="text-sm text-slate-400 mt-2 max-w-sm leading-relaxed">
              Tính năng liên kết đến mục **"{pageTitle}"** đang được hoàn thiện. Hãy xem mục "Sự kiện của tôi" để xem bản demo hoạt động!
            </p>
          </main>
        )}
      </div>
    </div>
  );
}

export default App;
