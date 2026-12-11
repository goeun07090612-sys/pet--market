import { useCallback, useEffect, useState } from 'react';
import BottomNav from './components/BottomNav';
import ScreenChatScheduler from './components/ScreenChatScheduler';
import ScreenDetail from './components/ScreenDetail';
import ScreenHomeFeed from './components/ScreenHomeFeed';
import ScreenOnboarding from './components/ScreenOnboarding';
import ScreenProfile from './components/ScreenProfile';
import ScreenSafeZones from './components/ScreenSafeZones';
import ScreenUpload from './components/ScreenUpload';
import {
  SAMPLE_LISTINGS,
  createListing,
  fetchListings,
  type Listing,
  type NewListingInput,
} from './lib/supabase';
import type { PetProfile, ScreenId, WalkAppointment } from './types/pet';

const INITIAL_PET_PROFILE: PetProfile = {
  registrationNumber: '410160012345678',
  ownerInfo: '김고은 · 20070906',
  isVerified: true,
  name: '별이',
  species: '반려견',
  breed: '말티즈',
  weightKg: 3.8,
  chestCm: 34,
  backLengthCm: 28,
  neighborhood: '성수동 · 서울숲 산책로 1.5km',
};

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('onboarding');
  const [petProfile, setPetProfile] = useState<PetProfile>(INITIAL_PET_PROFILE);
  const [listings, setListings] = useState<Listing[]>(SAMPLE_LISTINGS);
  const [isLoadingListings, setIsLoadingListings] = useState<boolean>(true);
  const [isFallbackData, setIsFallbackData] = useState<boolean>(false);
  const [dbNotice, setDbNotice] = useState<string | null>(null);

  const [selectedListing, setSelectedListing] = useState<Listing>(SAMPLE_LISTINGS[0]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([SAMPLE_LISTINGS[0].id]);
  const [reservedIds, setReservedIds] = useState<string[]>([]);
  const [confirmedAppointments, setConfirmedAppointments] = useState<
    Record<string, WalkAppointment>
  >({});

  const loadListings = useCallback(async () => {
    setIsLoadingListings(true);
    const result = await fetchListings();
    setListings(result.data);
    setIsFallbackData(result.isFallback);
    setDbNotice(result.errorMessage);
    if (result.data.length > 0) {
      setSelectedListing((prev) => {
        const match = result.data.find((item) => item.id === prev.id);
        return match || result.data[0];
      });
    }
    setIsLoadingListings(false);
  }, []);

  useEffect(() => {
    loadListings();
  }, [loadListings]);

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleSelectListing = (listing: Listing) => {
    setSelectedListing(listing);
    setActiveScreen('detail');
  };

  const handleSubmitListing = async (input: NewListingInput) => {
    const result = await createListing(input);
    if (result.data) {
      // Refresh from Supabase and prepend created row to guarantee top visibility immediately
      const refreshed = await fetchListings();
      if (!refreshed.isFallback && refreshed.data.length > 0) {
        const deduped = [
          result.data,
          ...refreshed.data.filter((item) => item.id !== result.data!.id),
        ];
        setListings(deduped);
        setIsFallbackData(false);
        setDbNotice(null);
      } else {
        setListings((prev) => [result.data!, ...prev]);
      }
      setSelectedListing(result.data);
      setActiveScreen('home');
      return { ok: true, created: result.data };
    }

    return { ok: false, error: result.errorMessage || 'DB 등록 실패' };
  };

  const handleStartChat = (listing: Listing, chosenSafeZone: string) => {
    setSelectedListing({ ...listing, pet_zone: chosenSafeZone });
    setActiveScreen('chat');
  };

  const handleReserveEscrow = (listing: Listing, chosenSafeZone: string) => {
    setSelectedListing({ ...listing, pet_zone: chosenSafeZone });
    setReservedIds((prev) => (prev.includes(listing.id) ? prev : [...prev, listing.id]));
  };

  const showBottomNav =
    activeScreen === 'home' ||
    activeScreen === 'safezone' ||
    activeScreen === 'chat' ||
    activeScreen === 'profile';

  return (
    <div className="min-h-screen w-full bg-[#ECE7DF] sm:py-6 sm:px-4 flex items-center justify-center">
      {/* Centered 390x844px Mobile App Frame (Responsive full-bleed on small viewports) */}
      <main className="w-full sm:w-[390px] h-[100dvh] sm:h-[844px] sm:max-h-[94vh] bg-[#F7F4EF] sm:rounded-[38px] sm:border-[6px] sm:border-[#1E2229] sm:shadow-[0_24px_70px_rgba(24,28,36,0.18)] overflow-hidden flex flex-col relative">
        {activeScreen === 'onboarding' && (
          <ScreenOnboarding
            initialProfile={petProfile}
            onComplete={(updated) => {
              setPetProfile(updated);
              setActiveScreen('home');
            }}
            onSkip={() => setActiveScreen('home')}
          />
        )}

        {activeScreen === 'home' && (
          <ScreenHomeFeed
            petProfile={petProfile}
            listings={listings}
            isLoading={isLoadingListings}
            isFallback={isFallbackData}
            dbNotice={dbNotice}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
            onSelectListing={handleSelectListing}
            onRefresh={loadListings}
            onOpenSafeZones={() => setActiveScreen('safezone')}
          />
        )}

        {activeScreen === 'safezone' && (
          <ScreenSafeZones
            listings={listings}
            onSelectListing={handleSelectListing}
          />
        )}

        {activeScreen === 'detail' && (
          <ScreenDetail
            listing={selectedListing}
            petProfile={petProfile}
            isFavorite={favoriteIds.includes(selectedListing.id)}
            isReserved={reservedIds.includes(selectedListing.id)}
            onToggleFavorite={handleToggleFavorite}
            onBack={() => setActiveScreen('home')}
            onStartChat={handleStartChat}
            onReserveEscrow={handleReserveEscrow}
          />
        )}

        {activeScreen === 'upload' && (
          <ScreenUpload
            petProfile={petProfile}
            onClose={() => setActiveScreen('home')}
            onSubmitListing={handleSubmitListing}
          />
        )}

        {activeScreen === 'chat' && (
          <ScreenChatScheduler
            listing={selectedListing}
            petProfile={petProfile}
            isReserved={reservedIds.includes(selectedListing.id)}
            onBack={() => setActiveScreen('detail')}
            onConfirmAppointment={(appt) =>
              setConfirmedAppointments((prev) => ({
                ...prev,
                [selectedListing.id]: appt,
              }))
            }
          />
        )}

        {activeScreen === 'profile' && (
          <ScreenProfile
            petProfile={petProfile}
            listings={listings}
            favoriteIds={favoriteIds}
            reservedIds={reservedIds}
            onEditPet={() => setActiveScreen('onboarding')}
            onSelectListing={handleSelectListing}
          />
        )}

        {showBottomNav && (
          <BottomNav
            activeScreen={activeScreen}
            onNavigate={(screen) => setActiveScreen(screen)}
            unreadChatCount={
              Object.keys(confirmedAppointments).length > 0 ? 0 : 1
            }
          />
        )}
      </main>
    </div>
  );
}
