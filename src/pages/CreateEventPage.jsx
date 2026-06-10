import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { StepsBar } from '../components/StepsBar';
import { UploadBox } from '../components/UploadBox';
import { TextareaWithCounter } from '../components/TextareaWithCounter';
import { SegmentedControl } from '../components/SegmentedControl';
import { RichTextEditor } from '../components/RichTextEditor';
import { ShowingCard } from '../components/ShowingCard';
import { Icon } from '../components/Icon';

const TRANSLATIONS = {
  Vie: {
    pageTitle: 'Tạo Sự Kiện Mới',
    saveBtn: 'Lưu nháp',
    continueBtn: 'Tiếp tục',
    steps: ['Thông tin sự kiện', 'Cấu hình vé', 'Cấu hình sơ đồ', 'Cấu hình thanh toán', 'Hoàn tất'],
    
    // Basic info
    basicInfoSection: '1. Thông tin cơ bản',
    uploadCoverLabel: 'Upload ảnh bìa (*)',
    uploadCoverHelper: '1280 x 720 px < 1Mb',
    uploadThumbLabel: 'Upload ảnh thumbnail',
    uploadThumbHelper: '720 x 958 px < 1Mb',
    uploadBtnText: 'Chọn hình ảnh',
    eventTitleLabel: 'Tiêu đề sự kiện (*)',
    eventTitlePlaceholder: 'Nhập tiêu đề ngắn gọn thu hút...',

    // Location
    locationSection: '2. Địa điểm sự kiện (*)',
    eventTypeOffline: 'Offline',
    eventTypeOnline: 'Online',
    locationNameLabel: 'Tên địa điểm (*)',
    locationNamePlaceholder: 'Ví dụ: Cung thể thao Quần Ngựa...',
    cityLabel: 'Tỉnh/ Thành phố (*)',
    cityPlaceholder: 'Chọn Tỉnh/ Thành phố',
    wardLabel: 'Phường/ Xã',
    wardPlaceholder: 'Chọn Phường/ Xã',
    streetLabel: 'Số nhà - Tên đường',
    streetPlaceholder: 'Ví dụ: 30 Văn Cao...',

    // Description
    detailsSection: '3. Chi tiết sự kiện (*)',
    editorLabel: 'Chi tiết sự kiện (*)',
    editorPlaceholder: 'Mô tả nội dung chương trình, dàn nghệ sĩ diễn giả, điều khoản tham gia sự kiện...',

    // Organizer
    organizerSection: '4. Ban tổ chức (*)',
    organizerLogoLabel: 'Upload logo (*)',
    organizerLogoHelper: '275 x 275 px < 1Mb',
    organizerNameLabel: 'Tên ban tổ chức (*)',
    organizerNamePlaceholder: 'Tên công ty hoặc tổ chức...',
    organizerDescLabel: 'Giới thiệu ban tổ chức (*)',
    organizerDescPlaceholder: 'Tóm tắt ngắn gọn về ban tổ chức...',

    // Step 2 Cấu hình vé
    backBtn: 'Quay lại',
    addShowtimeBtn: 'Thêm suất diễn mới',
    step2SectionTitle: 'Bước 2: Cấu hình suất diễn & vé (*)',
    step2EmptyDescription: 'Vui lòng thêm ít nhất một suất diễn và tạo các hạng vé tương ứng cho sự kiện của bạn.',
  },
  Eng: {
    pageTitle: 'Create New Event',
    saveBtn: 'Save Draft',
    continueBtn: 'Continue',
    steps: ['Event Information', 'Tickets Config', 'Seatmap Config', 'Payment Config', 'Complete'],
    
    // Basic info
    basicInfoSection: '1. Basic Information',
    uploadCoverLabel: 'Upload Cover Image (*)',
    uploadCoverHelper: '1280 x 720 px < 1Mb',
    uploadThumbLabel: 'Upload Thumbnail Image',
    uploadThumbHelper: '720 x 958 px < 1Mb',
    uploadBtnText: 'Select Image',
    eventTitleLabel: 'Event Title (*)',
    eventTitlePlaceholder: 'Enter a concise, attractive title...',

    // Location
    locationSection: '2. Event Location (*)',
    eventTypeOffline: 'Offline',
    eventTypeOnline: 'Online',
    locationNameLabel: 'Venue Name (*)',
    locationNamePlaceholder: 'Example: Queen’s Sports Palace...',
    cityLabel: 'Province/ City (*)',
    cityPlaceholder: 'Select Province/ City',
    wardLabel: 'Ward/ District',
    wardPlaceholder: 'Select Ward/ District',
    streetLabel: 'Street Address',
    streetPlaceholder: 'Example: 30 Van Cao Street...',

    // Description
    detailsSection: '3. Event Details (*)',
    editorLabel: 'Event Details (*)',
    editorPlaceholder: 'Describe the program schedule, line-up of artists or speakers, terms and conditions...',

    // Organizer
    organizerSection: '4. Organizer Info (*)',
    organizerLogoLabel: 'Upload Logo (*)',
    organizerLogoHelper: '275 x 275 px < 1Mb',
    organizerNameLabel: 'Organizer Name (*)',
    organizerNamePlaceholder: 'Company or organization name...',
    organizerDescLabel: 'About Organizer (*)',
    organizerDescPlaceholder: 'Brief summary of the organizer...',

    // Step 2 Tickets Config
    backBtn: 'Back',
    addShowtimeBtn: 'Add new showtime',
    step2SectionTitle: 'Step 2: Showtimes & Tickets Config (*)',
    step2EmptyDescription: 'Please add at least one showtime and configure tickets for your event.',
  }
};

export const CreateEventPage = ({
  language = 'Vie',
  onBack,
  onSave,
  onContinue,
  className = '',
  ...props
}) => {
  const t = TRANSLATIONS[language] || TRANSLATIONS.Vie;

  // Active step flow (1: Basic details, 2: Tickets config)
  const [activeStep, setActiveStep] = useState(1);

  // Form states (Step 1)
  const [thumbUrl, setThumbUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [eventTitle, setEventTitle] = useState('');
  const [locationType, setLocationType] = useState('offline'); // 'offline' | 'online'
  const [locationName, setLocationName] = useState('');
  const [city, setCity] = useState('');
  const [ward, setWard] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [eventDetails, setEventDetails] = useState('');
  const [orgLogoUrl, setOrgLogoUrl] = useState('');
  const [orgName, setOrgName] = useState('');
  const [orgDesc, setOrgDesc] = useState('');

  // Form states (Step 2)
  const [showings, setShowings] = useState([
    {
      id: 'show_default',
      date: '',
      startTime: '',
      endTime: '',
      ticketTypes: [
        { id: 'ticket_default_1', name: 'Vip 1' },
        { id: 'ticket_default_2', name: 'Vip 2' },
        { id: 'ticket_default_3', name: 'Vip 3' }
      ]
    }
  ]);
  const [expandedShowingId, setExpandedShowingId] = useState('show_default');

  // Step 1 Validation
  const isStep1Valid = eventTitle && locationName && orgName && orgDesc;

  // Step 2 Validation
  const isStep2Valid = showings.length > 0 && showings.every(show => 
    show.date && 
    show.startTime && 
    show.endTime && 
    show.ticketTypes.length > 0 && 
    show.ticketTypes.every(ticket => ticket.name)
  );

  const handleSaveDraft = () => {
    if (onSave) {
      onSave({
        thumbUrl, coverUrl, eventTitle, locationType, locationName,
        city, ward, streetAddress, eventDetails, orgLogoUrl, orgName, orgDesc,
        showings,
        activeStep
      });
    }
  };

  const handleContinue = () => {
    if (activeStep === 1) {
      if (isStep1Valid) {
        setActiveStep(2);
      }
    } else {
      if (isStep2Valid && onContinue) {
        onContinue({
          thumbUrl, coverUrl, eventTitle, locationType, locationName,
          city, ward, streetAddress, eventDetails, orgLogoUrl, orgName, orgDesc,
          showings
        });
      }
    }
  };

  const handleAddShowing = () => {
    const newShowingId = `show_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const newShowing = {
      id: newShowingId,
      date: '',
      startTime: '',
      endTime: '',
      ticketTypes: [
        { id: `ticket_${Date.now()}`, name: 'Vip 1' }
      ]
    };
    setShowings(prev => [...prev, newShowing]);
    setExpandedShowingId(newShowingId);
  };

  const handleDeleteShowing = (showingId) => {
    setShowings(prev => prev.filter(s => s.id !== showingId));
  };

  const handleShowingChange = (showingId, updatedShowing) => {
    setShowings(prev => prev.map(s => s.id === showingId ? updatedShowing : s));
  };

  const isFormValid = activeStep === 1 ? isStep1Valid : isStep2Valid;

  return (
    <div className={`flex flex-col flex-grow bg-dark-bg text-slate-100 ${className}`} {...props}>
      {/* 1. SUB HEADER (Steps indicators & actions) */}
      <div className="sticky top-0 bg-slate-900/90 border-b border-slate-800/80 p-4 z-10 backdrop-blur-md">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Steps indicators */}
          <StepsBar activeStep={activeStep} steps={t.steps} className="flex-grow max-w-2xl" />

          {/* Action buttons */}
          <div className="flex items-center gap-3 shrink-0 self-end md:self-auto">
            {activeStep === 2 && (
              <button
                type="button"
                onClick={() => setActiveStep(1)}
                className="px-5 py-2.5 bg-transparent border border-slate-700 hover:border-slate-500 text-slate-200 text-sm font-bold rounded-lg cursor-pointer transition-colors"
              >
                {t.backBtn}
              </button>
            )}
            <button
              type="button"
              onClick={handleSaveDraft}
              className="px-5 py-2.5 bg-transparent border border-slate-700 hover:border-slate-500 text-slate-200 text-sm font-bold rounded-lg cursor-pointer transition-colors"
            >
              {t.saveBtn}
            </button>
            <button
              type="button"
              onClick={handleContinue}
              disabled={!isFormValid}
              className={`px-5 py-2.5 text-white text-sm font-bold rounded-lg transition-all
                ${isFormValid 
                  ? 'bg-brand-500 hover:bg-brand-400 cursor-pointer shadow-lg shadow-brand-500/20 active:scale-97' 
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed opacity-50'
                }`}
            >
              {t.continueBtn}
            </button>
          </div>
        </div>
      </div>

      {/* 2. FORM CONTENTS BODY */}
      <div className="flex-grow overflow-y-auto p-4 sm:p-6 md:p-8">
        <div className="max-w-3xl mx-auto flex flex-col gap-6">
          
          {/* Back Action link */}
          {onBack && (
            <button 
              onClick={onBack}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-200 cursor-pointer transition-colors w-fit -mt-2"
            >
              ← {language === 'Vie' ? 'Quay lại sự kiện của tôi' : 'Back to my events'}
            </button>
          )}

          {activeStep === 1 ? (
            /* STEP 1 FORM CONTENTS */
            <>
              {/* SECTION 1: Basic Info */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
                <h3 className="text-base font-bold text-slate-100 tracking-wide">
                  {t.basicInfoSection}
                </h3>

                {/* Images Upload block */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <UploadBox
                    type="cover"
                    value={coverUrl}
                    onChange={setCoverUrl}
                    label={t.uploadCoverLabel}
                    helperText={t.uploadCoverHelper}
                    uploadButtonText={t.uploadBtnText}
                    className="md:col-span-2"
                  />
                  <UploadBox
                    type="thumbnail"
                    value={thumbUrl}
                    onChange={setThumbUrl}
                    label={t.uploadThumbLabel}
                    helperText={t.uploadThumbHelper}
                    uploadButtonText={t.uploadBtnText}
                  />
                </div>

                {/* Event Title */}
                <TextareaWithCounter
                  label={t.eventTitleLabel}
                  placeholder={t.eventTitlePlaceholder}
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  maxLength={100}
                  required
                />
              </div>

              {/* SECTION 2: Location Info */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
                <h3 className="text-base font-bold text-slate-100 tracking-wide">
                  {t.locationSection}
                </h3>

                {/* Segmented Offline/Online toggle */}
                <SegmentedControl
                  options={[
                    { id: 'offline', label: t.eventTypeOffline, icon: 'location-pin' },
                    { id: 'online', label: t.eventTypeOnline, icon: 'calendar-star' }
                  ]}
                  value={locationType}
                  onChange={setLocationType}
                />

                {locationType === 'offline' ? (
                  // Offline Venue Form Block
                  <>
                    <TextareaWithCounter
                      label={t.locationNameLabel}
                      placeholder={t.locationNamePlaceholder}
                      value={locationName}
                      onChange={(e) => setLocationName(e.target.value)}
                      maxLength={100}
                      required
                    />

                    {/* Dropdowns row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* City dropdown select */}
                      <div className="flex flex-col gap-2 w-full">
                        <label className="text-sm font-semibold text-slate-100">
                          {t.cityLabel}
                        </label>
                        <select
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="bg-white border border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20 rounded-lg p-3 text-sm text-slate-900 outline-none hover:border-slate-400 cursor-pointer"
                        >
                          <option value="" disabled>{t.cityPlaceholder}</option>
                          <option value="Hồ Chí Minh">Hồ Chí Minh</option>
                          <option value="Hà Nội">Hà Nội</option>
                          <option value="Đà Nẵng">Đà Nẵng</option>
                        </select>
                      </div>

                      {/* Ward dropdown select */}
                      <div className="flex flex-col gap-2 w-full">
                        <label className="text-sm font-semibold text-slate-100">
                          {t.wardLabel}
                        </label>
                        <select
                          value={ward}
                          onChange={(e) => setWard(e.target.value)}
                          className="bg-white border border-slate-300 focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20 rounded-lg p-3 text-sm text-slate-900 outline-none hover:border-slate-400 cursor-pointer"
                        >
                          <option value="" disabled>{t.wardPlaceholder}</option>
                          <option value="Phường Bến Nghé, Quận 1">Phường Bến Nghé, Quận 1</option>
                          <option value="Phường Liễu Giai, Quận Ba Đình">Phường Liễu Giai, Quận Ba Đình</option>
                        </select>
                      </div>
                    </div>

                    {/* Street address */}
                    <TextareaWithCounter
                      label={t.streetLabel}
                      placeholder={t.streetPlaceholder}
                      value={streetAddress}
                      onChange={(e) => setStreetAddress(e.target.value)}
                      maxLength={100}
                    />
                  </>
                ) : (
                  // Online Event address
                  <TextareaWithCounter
                    label={language === 'Vie' ? 'Đường dẫn Sự kiện Online (*)' : 'Online Event Link (*)'}
                    placeholder="https://zoom.us/j/..."
                    value={locationName}
                    onChange={(e) => setLocationName(e.target.value)}
                    maxLength={150}
                    required
                  />
                )}
              </div>

              {/* SECTION 3: Event Details Description */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
                <h3 className="text-base font-bold text-slate-100 tracking-wide">
                  {t.detailsSection}
                </h3>

                <RichTextEditor
                  label={t.editorLabel}
                  placeholder={t.editorPlaceholder}
                  value={eventDetails}
                  onChange={(e) => setEventDetails(e.target.value)}
                  required
                  formatLabel={language === 'Vie' ? 'Thân bài' : 'Body text'}
                  colorLabel={language === 'Vie' ? 'Màu chữ' : 'Text color'}
                  alignLabel={language === 'Vie' ? 'Căn chỉnh' : 'Alignment'}
                  insertLabel={language === 'Vie' ? 'Chèn ảnh/video' : 'Insert media'}
                />
              </div>

              {/* SECTION 4: Organizer Info */}
              <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 sm:p-6 flex flex-col gap-5">
                <h3 className="text-base font-bold text-slate-100 tracking-wide">
                  {t.organizerSection}
                </h3>

                <div className="flex flex-col md:flex-row gap-5 items-start">
                  <UploadBox
                    type="avatar"
                    value={orgLogoUrl}
                    onChange={setOrgLogoUrl}
                    label={t.organizerLogoLabel}
                    helperText={t.organizerLogoHelper}
                    uploadButtonText={t.uploadBtnText}
                    className="shrink-0"
                  />

                  <div className="flex-grow w-full flex flex-col gap-4">
                    <TextareaWithCounter
                      label={t.organizerNameLabel}
                      placeholder={t.organizerNamePlaceholder}
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      maxLength={100}
                      required
                    />
                    <TextareaWithCounter
                      label={t.organizerDescLabel}
                      placeholder={t.organizerDescPlaceholder}
                      value={orgDesc}
                      onChange={(e) => setOrgDesc(e.target.value)}
                      maxLength={150}
                      required
                    />
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* STEP 2 FORM CONTENTS (Showings & Tickets Config) */
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <h3 className="text-base font-bold text-slate-100 tracking-wide">
                  {t.step2SectionTitle}
                </h3>
                {showings.length === 0 && (
                  <p className="text-sm text-slate-400">
                    {t.step2EmptyDescription}
                  </p>
                )}
              </div>

              {/* Showings list */}
              {showings.map((showing, index) => (
                <ShowingCard
                  key={showing.id}
                  showing={showing}
                  showingIndex={index}
                  allShowings={showings}
                  isExpanded={expandedShowingId === showing.id}
                  onToggleExpand={() => setExpandedShowingId(expandedShowingId === showing.id ? null : showing.id)}
                  onChange={handleShowingChange}
                  onDelete={() => handleDeleteShowing(showing.id)}
                  language={language}
                />
              ))}

              {/* Add showtime button */}
              <button
                type="button"
                onClick={handleAddShowing}
                className="flex items-center justify-center gap-2 py-4 bg-slate-900 border-2 border-dashed border-slate-800 hover:border-brand-500/60 text-slate-300 hover:text-brand-500 rounded-2xl cursor-pointer text-sm font-bold transition-all duration-300 select-none shadow-sm hover:shadow-brand-500/5 active:scale-[0.995]"
              >
                <Icon name="plus" size={16} />
                {t.addShowtimeBtn}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

CreateEventPage.propTypes = {
  /** Language configuration code: 'Vie' | 'Eng' */
  language: PropTypes.oneOf(['Vie', 'Eng']),
  /** Callback triggered when clicking back button */
  onBack: PropTypes.func,
  /** Callback triggered when clicking Save Draft */
  onSave: PropTypes.func,
  /** Callback triggered when form is validated and Continue clicked */
  onContinue: PropTypes.func,
  /** Extra class styles */
  className: PropTypes.string,
};
