import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar as NativeStatusBar,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from "react-native";

type Tab = "Discover" | "Likes" | "Inbox" | "You";
type Person = {
  name: string;
  age: number;
  initials: string;
  course: string;
  distance: string;
  color: string;
  bio: string;
  interests: string[];
  mutual: boolean;
};

const people: Person[] = [
  {
    name: "Maya",
    age: 21,
    initials: "M",
    course: "Design · Northside Uni",
    distance: "1.2 km away",
    color: "#E8B6A1",
    bio: "Collecting little moments, good playlists and recommendations for the best iced coffee.",
    interests: ["Art", "Coffee", "Hiking"],
    mutual: true,
  },
  {
    name: "Leo",
    age: 23,
    initials: "L",
    course: "Engineering · Northside Uni",
    distance: "2.4 km away",
    color: "#B7C7B1",
    bio: "Weekend trail walker. Currently trying to make the perfect sourdough.",
    interests: ["Outdoors", "Cooking", "Music"],
    mutual: false,
  },
  {
    name: "Ari",
    age: 22,
    initials: "A",
    course: "Product designer · Fieldwork",
    distance: "3.1 km away",
    color: "#D7B9D2",
    bio: "Always up for a bookshop detour or a very competitive board game.",
    interests: ["Books", "Design", "Games"],
    mutual: false,
  },
];

const colors = {
  ink: "#292824",
  muted: "#858178",
  paper: "#F8F5F0",
  white: "#FFFFFF",
  coral: "#E87561",
  coralLight: "#FCE9E4",
  line: "#ECE7DF",
  green: "#5E806A",
};

function RoundButton({
  label,
  onPress,
  style,
  textStyle,
}: {
  label: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.roundButton,
        style,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.roundButtonText, textStyle]}>{label}</Text>
    </Pressable>
  );
}

function Header({ onFilter }: { onFilter: () => void }) {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.brand}>orbit<Text style={styles.brandDot}>.</Text></Text>
        <Text style={styles.headerSub}>A little closer to your kind of person.</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Adjust distance"
        onPress={onFilter}
        style={styles.distancePill}
      >
        <Text style={styles.distanceIcon}>⌖</Text>
        <Text style={styles.distanceText}>5 km</Text>
        <Text style={styles.chevron}>⌄</Text>
      </Pressable>
    </View>
  );
}

function ProfileCard({
  person,
  onLike,
  onPass,
  onNote,
}: {
  person: Person;
  onLike: () => void;
  onPass: () => void;
  onNote: () => void;
}) {
  return (
    <View style={styles.profileCard}>
      <View style={[styles.portrait, { backgroundColor: person.color }]}>
        <View style={styles.sunCircle} />
        <View style={styles.portraitContent}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{person.initials}</Text>
          </View>
          <Text style={styles.portraitCaption}>A good day to meet someone</Text>
        </View>
        <View style={styles.onlineTag}>
          <View style={styles.onlineDot} />
          <Text style={styles.onlineText}>Verified community</Text>
        </View>
      </View>
      <View style={styles.profileInfo}>
        <View style={styles.nameLine}>
          <Text style={styles.personName}>{person.name}, {person.age}</Text>
          <Text style={styles.distanceSmall}>{person.distance}</Text>
        </View>
        <Text style={styles.personCourse}>{person.course}</Text>
        <Text style={styles.bio}>{person.bio}</Text>
        <View style={styles.interestRow}>
          {person.interests.map((interest) => (
            <View key={interest} style={styles.interestPill}>
              <Text style={styles.interestText}>{interest}</Text>
            </View>
          ))}
        </View>
        <View style={styles.cardActions}>
          <RoundButton label="×" onPress={onPass} style={styles.passButton} textStyle={styles.passText} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Send ${person.name} a note`}
            onPress={onNote}
            style={({ pressed }) => [styles.noteButton, pressed && styles.pressed]}
          >
            <Text style={styles.noteIcon}>✎</Text>
            <Text style={styles.noteText}>Say hi</Text>
          </Pressable>
          <RoundButton label="♥" onPress={onLike} style={styles.likeButton} textStyle={styles.likeText} />
        </View>
      </View>
    </View>
  );
}

function DiscoverScreen({
  person,
  onLike,
  onPass,
  onNote,
  onFilter,
}: {
  person: Person | undefined;
  onLike: () => void;
  onPass: () => void;
  onNote: () => void;
  onFilter: () => void;
}) {
  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <Header onFilter={onFilter} />
      <View style={styles.sectionIntro}>
        <View>
          <Text style={styles.eyebrow}>YOUR NEIGHBORHOOD</Text>
          <Text style={styles.sectionTitle}>Someone new,{"\n"}closer by.</Text>
        </View>
        <View style={styles.peopleCount}>
          <Text style={styles.peopleCountNumber}>12</Text>
          <Text style={styles.peopleCountLabel}>near you</Text>
        </View>
      </View>
      {person ? (
        <ProfileCard
          person={person}
          onLike={onLike}
          onPass={onPass}
          onNote={onNote}
        />
      ) : (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>☀</Text>
          <Text style={styles.emptyTitle}>You’re all caught up</Text>
          <Text style={styles.emptyCopy}>Check back soon. New people join every day.</Text>
        </View>
      )}
      <View style={styles.promiseCard}>
        <View style={styles.promiseIconWrap}>
          <Text style={styles.promiseIcon}>✳</Text>
        </View>
        <View style={styles.promiseTextWrap}>
          <Text style={styles.promiseTitle}>No games. No paywalls.</Text>
          <Text style={styles.promiseCopy}>Good connections should be free.</Text>
        </View>
        <Text style={styles.promiseHeart}>♡</Text>
      </View>
    </ScrollView>
  );
}

function LikesScreen({ onOpenDiscover }: { onOpenDiscover: () => void }) {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.simpleHeader}>
        <Text style={styles.eyebrow}>THE FEELING IS MUTUAL</Text>
        <Text style={styles.sectionTitle}>Your likes</Text>
        <Text style={styles.screenDescription}>When you both say yes, you can start talking. No waiting around.</Text>
      </View>
      <View style={styles.matchBanner}>
        <Text style={styles.matchSparkle}>✦</Text>
        <View style={styles.matchBannerCopy}>
          <Text style={styles.matchBannerTitle}>It’s a match with Sam!</Text>
          <Text style={styles.matchBannerSub}>You both liked each other. Say hello?</Text>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => Alert.alert("Your match", "Messaging will be ready when your account is connected.")}
          style={styles.matchArrow}
        >
          <Text style={styles.matchArrowText}>›</Text>
        </Pressable>
      </View>
      <Text style={styles.listHeading}>PEOPLE WHO LIKED YOU</Text>
      {[
        { name: "Sam", initials: "S", note: "“That little bookstore looks lovely.”", color: "#D9B7A7" },
        { name: "Jamie", initials: "J", note: "Liked your profile", color: "#B8C6D4" },
      ].map((person) => (
        <View key={person.name} style={styles.likeRow}>
          <View style={[styles.smallAvatar, { backgroundColor: person.color }]}>
            <Text style={styles.smallAvatarText}>{person.initials}</Text>
          </View>
          <View style={styles.likePersonInfo}>
            <Text style={styles.likeName}>{person.name}</Text>
            <Text style={styles.likeNote}>{person.note}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Like ${person.name} back`}
            onPress={() => Alert.alert("It’s a match!", `You and ${person.name} like each other. Messaging will be ready soon.`)}
            style={styles.smallLikeButton}
          >
            <Text style={styles.smallLikeText}>♥</Text>
          </Pressable>
        </View>
      ))}
      <Pressable onPress={onOpenDiscover} style={styles.discoverLink}>
        <Text style={styles.discoverLinkText}>Keep discovering  →</Text>
      </Pressable>
    </ScrollView>
  );
}

function InboxScreen() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.simpleHeader}>
        <Text style={styles.eyebrow}>GOOD THINGS START HERE</Text>
        <Text style={styles.sectionTitle}>Your inbox</Text>
        <Text style={styles.screenDescription}>A match is a little hello from both sides.</Text>
      </View>
      <View style={styles.inboxMatch}>
        <View style={styles.matchFaces}>
          <View style={[styles.smallAvatar, styles.faceOne]}><Text style={styles.smallAvatarText}>S</Text></View>
          <View style={[styles.smallAvatar, styles.faceTwo]}><Text style={styles.smallAvatarText}>Y</Text></View>
        </View>
        <Text style={styles.inboxMatchTitle}>You and Sam matched!</Text>
        <Text style={styles.inboxMatchCopy}>Send the first note. It can be small.</Text>
        <Pressable
          onPress={() => Alert.alert("Your match", "Messaging will be ready when your account is connected.")}
          style={styles.startChatButton}
        >
          <Text style={styles.startChatText}>Say hello</Text>
        </Pressable>
      </View>
      <View style={styles.inboxFootnote}>
        <Text style={styles.inboxFootnoteIcon}>♡</Text>
        <Text style={styles.inboxFootnoteText}>Your conversations are yours. Take your time, and only share what feels right.</Text>
      </View>
    </ScrollView>
  );
}

function YouScreen() {
  const [verification, setVerification] = useState<"student" | "work">("student");
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
      <View style={styles.simpleHeader}>
        <Text style={styles.eyebrow}>YOUR SPACE</Text>
        <Text style={styles.sectionTitle}>A little about you.</Text>
      </View>
      <View style={styles.ownProfile}>
        <View style={styles.ownAvatar}><Text style={styles.ownAvatarText}>Y</Text></View>
        <View>
          <Text style={styles.personName}>Your profile</Text>
          <Text style={styles.personCourse}>Add a photo and tell your story</Text>
        </View>
        <Text style={styles.editArrow}>›</Text>
      </View>
      <View style={styles.verifyCard}>
        <View style={styles.verifyHeading}>
          <View style={styles.verifyMark}><Text style={styles.verifyMarkText}>✓</Text></View>
          <View style={styles.verifyHeadingCopy}>
            <Text style={styles.verifyTitle}>A community you can trust</Text>
            <Text style={styles.verifySub}>Verify with a school or work ID</Text>
          </View>
        </View>
        <View style={styles.verifyOptions}>
          <Pressable
            accessibilityRole="button"
            onPress={() => setVerification("student")}
            style={[styles.verifyOption, verification === "student" && styles.verifyOptionActive]}
          >
            <Text style={styles.verifyEmoji}>⌂</Text>
            <Text style={[styles.verifyOptionText, verification === "student" && styles.verifyOptionTextActive]}>Student ID</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => setVerification("work")}
            style={[styles.verifyOption, verification === "work" && styles.verifyOptionActive]}
          >
            <Text style={styles.verifyEmoji}>▤</Text>
            <Text style={[styles.verifyOptionText, verification === "work" && styles.verifyOptionTextActive]}>Work ID</Text>
          </Pressable>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => Alert.alert("Verification", "ID upload will be available when verification is connected.")}
          style={styles.uploadButton}
        >
          <Text style={styles.uploadButtonText}>Continue with {verification === "student" ? "student" : "work"} ID</Text>
        </Pressable>
        <Text style={styles.privacyNote}>Your ID is only for verification and is never shown on your profile.</Text>
      </View>
      <View style={styles.freeCard}>
        <Text style={styles.freeIcon}>♡</Text>
        <View style={styles.freeCopy}>
          <Text style={styles.freeTitle}>Always free. People first.</Text>
          <Text style={styles.freeSub}>No premium tiers. No boosts. Just people.</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function BottomNav({
  activeTab,
  onChange,
  likeCount,
}: {
  activeTab: Tab;
  onChange: (tab: Tab) => void;
  likeCount: number;
}) {
  const tabs: { name: Tab; icon: string }[] = [
    { name: "Discover", icon: "⌕" },
    { name: "Likes", icon: "♡" },
    { name: "Inbox", icon: "✉" },
    { name: "You", icon: "○" },
  ];
  return (
    <View style={styles.bottomNav}>
      {tabs.map((tab) => {
        const selected = activeTab === tab.name;
        return (
          <Pressable
            key={tab.name}
            accessibilityRole="button"
            accessibilityLabel={tab.name}
            accessibilityState={{ selected }}
            onPress={() => onChange(tab.name)}
            style={styles.navItem}
          >
            <View style={styles.navIconWrap}>
              <Text style={[styles.navIcon, selected && styles.navIconActive]}>{tab.icon}</Text>
              {tab.name === "Likes" && likeCount > 0 && <View style={styles.navDot} />}
            </View>
            <Text style={[styles.navLabel, selected && styles.navLabelActive]}>{tab.name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("Discover");
  const [currentPerson, setCurrentPerson] = useState(0);
  const [matchVisible, setMatchVisible] = useState(false);

  const advance = () => setCurrentPerson((index) => index + 1);
  const likeCurrent = () => {
    if (people[currentPerson]?.mutual) {
      setMatchVisible(true);
    }
    advance();
  };
  const startNote = () => {
    const person = people[currentPerson];
    if (person) {
      Alert.alert(`Say hi to ${person.name}`, "Note sending will be available when your account is connected.");
    }
  };
  const filter = () => Alert.alert("Your distance", "Showing people within 5 km.", [{ text: "Sounds good" }]);

  return (
    <View style={styles.app}>
      <NativeStatusBar barStyle="dark-content" backgroundColor={colors.paper} />
      <View style={styles.screen}>
        {activeTab === "Discover" && (
          <DiscoverScreen
            person={people[currentPerson]}
            onLike={likeCurrent}
            onPass={advance}
            onNote={startNote}
            onFilter={filter}
          />
        )}
        {activeTab === "Likes" && <LikesScreen onOpenDiscover={() => setActiveTab("Discover")} />}
        {activeTab === "Inbox" && <InboxScreen />}
        {activeTab === "You" && <YouScreen />}
      </View>
      <BottomNav
        activeTab={activeTab}
        onChange={setActiveTab}
        likeCount={matchVisible ? 1 : 0}
      />
      {matchVisible && (
        <View style={styles.matchOverlay}>
          <View style={styles.matchModal}>
            <Text style={styles.modalSparkle}>✦</Text>
            <Text style={styles.modalEyebrow}>THAT’S MUTUAL</Text>
            <Text style={styles.modalTitle}>You and Maya{"\n"}like each other.</Text>
            <Text style={styles.modalBody}>No waiting list. Just a little chance to say hello.</Text>
            <Pressable
              onPress={() => {
                setMatchVisible(false);
                setActiveTab("Inbox");
              }}
              style={styles.modalPrimary}
            >
              <Text style={styles.modalPrimaryText}>Send a little hello</Text>
            </Pressable>
            <Pressable onPress={() => setMatchVisible(false)} style={styles.modalSecondary}>
              <Text style={styles.modalSecondaryText}>Keep discovering</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  app: { flex: 1, backgroundColor: colors.paper },
  screen: { flex: 1 },
  scrollContent: {
    paddingTop: 10,
    paddingHorizontal: 22,
    paddingBottom: 26,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 27,
  },
  brand: { color: colors.ink, fontSize: 29, fontWeight: "800", letterSpacing: -1.5 },
  brandDot: { color: colors.coral },
  headerSub: { marginTop: 1, fontSize: 11, color: colors.muted },
  distancePill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 22,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderWidth: 1,
    borderColor: colors.line,
  },
  distanceIcon: { color: colors.coral, fontSize: 15, marginRight: 5 },
  distanceText: { color: colors.ink, fontSize: 12, fontWeight: "700" },
  chevron: { color: colors.muted, marginLeft: 5, fontSize: 12 },
  sectionIntro: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: 17,
  },
  eyebrow: { color: colors.coral, fontSize: 9, fontWeight: "800", letterSpacing: 1.6 },
  sectionTitle: {
    color: colors.ink,
    fontSize: 29,
    lineHeight: 33,
    fontWeight: "700",
    letterSpacing: -0.8,
    marginTop: 7,
  },
  peopleCount: { alignItems: "flex-end", paddingBottom: 3 },
  peopleCountNumber: { color: colors.ink, fontSize: 19, fontWeight: "700" },
  peopleCountLabel: { color: colors.muted, fontSize: 10, marginTop: 1 },
  profileCard: {
    backgroundColor: colors.white,
    borderRadius: 25,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#EEE9E1",
  },
  portrait: { height: 224, alignItems: "center", justifyContent: "center", overflow: "hidden" },
  sunCircle: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "rgba(255,255,255,0.17)",
    top: -105,
    right: -85,
  },
  portraitContent: { alignItems: "center", marginTop: 9 },
  avatar: {
    width: 116,
    height: 116,
    borderRadius: 58,
    backgroundColor: "rgba(255,255,255,0.68)",
    borderWidth: 5,
    borderColor: "rgba(255,255,255,0.48)",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "rgba(75,55,47,0.72)", fontSize: 56, fontWeight: "300" },
  portraitCaption: { color: "#624F48", fontSize: 10, marginTop: 8, fontWeight: "600" },
  onlineTag: {
    position: "absolute",
    top: 13,
    left: 13,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "rgba(255,255,255,0.82)",
    borderRadius: 14,
  },
  onlineDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.green, marginRight: 6 },
  onlineText: { color: "#516457", fontSize: 9, fontWeight: "700" },
  profileInfo: { paddingHorizontal: 17, paddingTop: 15, paddingBottom: 14 },
  nameLine: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  personName: { color: colors.ink, fontSize: 20, fontWeight: "700", letterSpacing: -0.3 },
  distanceSmall: { color: colors.muted, fontSize: 10 },
  personCourse: { color: colors.green, fontSize: 11, fontWeight: "600", marginTop: 4 },
  bio: { color: "#625F58", fontSize: 12, lineHeight: 17, marginTop: 11 },
  interestRow: { flexDirection: "row", marginTop: 11, gap: 7 },
  interestPill: { backgroundColor: "#F5F2ED", borderRadius: 12, paddingVertical: 5, paddingHorizontal: 10 },
  interestText: { color: "#68645D", fontSize: 9, fontWeight: "600" },
  cardActions: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 13, marginTop: 15 },
  roundButton: {
    width: 43,
    height: 43,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  roundButtonText: { fontSize: 23, fontWeight: "500" },
  passButton: { backgroundColor: "#F5F2EE", borderWidth: 1, borderColor: colors.line },
  passText: { color: "#8C8880", fontSize: 28, lineHeight: 31 },
  likeButton: { backgroundColor: colors.coral },
  likeText: { color: colors.white, fontSize: 18 },
  noteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: 43,
    paddingHorizontal: 20,
    borderRadius: 22,
    backgroundColor: colors.coralLight,
  },
  noteIcon: { color: colors.coral, fontSize: 15 },
  noteText: { color: "#BD5B4C", fontSize: 11, fontWeight: "700" },
  promiseCard: {
    backgroundColor: "#F0ECE5",
    borderRadius: 17,
    marginTop: 13,
    paddingHorizontal: 13,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
  },
  promiseIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  promiseIcon: { color: colors.coral, fontSize: 18 },
  promiseTextWrap: { marginLeft: 10, flex: 1 },
  promiseTitle: { color: colors.ink, fontSize: 11, fontWeight: "700" },
  promiseCopy: { color: colors.muted, fontSize: 9, marginTop: 3 },
  promiseHeart: { color: colors.coral, fontSize: 19 },
  emptyCard: {
    height: 355,
    backgroundColor: colors.white,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: colors.line,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  emptyIcon: { color: colors.coral, fontSize: 34 },
  emptyTitle: { color: colors.ink, fontSize: 18, fontWeight: "700", marginTop: 15 },
  emptyCopy: { color: colors.muted, textAlign: "center", fontSize: 12, lineHeight: 18, marginTop: 7 },
  simpleHeader: { paddingTop: 18, marginBottom: 24 },
  screenDescription: { color: colors.muted, fontSize: 12, lineHeight: 18, marginTop: 10, maxWidth: 300 },
  matchBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FCE9E4",
    borderRadius: 19,
    padding: 15,
    marginBottom: 28,
  },
  matchSparkle: { fontSize: 24, color: colors.coral, marginRight: 12 },
  matchBannerCopy: { flex: 1 },
  matchBannerTitle: { color: colors.ink, fontSize: 13, fontWeight: "700" },
  matchBannerSub: { color: "#88746E", fontSize: 10, marginTop: 4 },
  matchArrow: { width: 28, height: 28, borderRadius: 14, backgroundColor: colors.white, alignItems: "center", justifyContent: "center" },
  matchArrowText: { color: colors.coral, fontSize: 21, lineHeight: 24 },
  listHeading: { color: colors.muted, fontSize: 9, fontWeight: "800", letterSpacing: 1.4, marginBottom: 9 },
  likeRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 12,
    marginBottom: 9,
  },
  smallAvatar: { width: 46, height: 46, borderRadius: 23, alignItems: "center", justifyContent: "center" },
  smallAvatarText: { color: "#51483F", fontSize: 23, fontWeight: "500" },
  likePersonInfo: { flex: 1, marginLeft: 11 },
  likeName: { color: colors.ink, fontSize: 13, fontWeight: "700" },
  likeNote: { color: colors.muted, fontSize: 10, marginTop: 4 },
  smallLikeButton: { width: 34, height: 34, borderRadius: 17, backgroundColor: colors.coralLight, alignItems: "center", justifyContent: "center" },
  smallLikeText: { color: colors.coral, fontSize: 15 },
  discoverLink: { alignSelf: "center", marginTop: 17, padding: 9 },
  discoverLinkText: { color: colors.coral, fontSize: 12, fontWeight: "700" },
  inboxMatch: {
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 23,
    marginTop: 4,
  },
  matchFaces: { flexDirection: "row", marginBottom: 14 },
  faceOne: { backgroundColor: "#D9B7A7", borderWidth: 2, borderColor: colors.white },
  faceTwo: { backgroundColor: "#E9C9A6", borderWidth: 2, borderColor: colors.white, marginLeft: -9 },
  inboxMatchTitle: { color: colors.ink, fontSize: 16, fontWeight: "700" },
  inboxMatchCopy: { color: colors.muted, fontSize: 11, marginTop: 6 },
  startChatButton: { backgroundColor: colors.coral, borderRadius: 20, paddingHorizontal: 24, paddingVertical: 11, marginTop: 18 },
  startChatText: { color: colors.white, fontSize: 11, fontWeight: "700" },
  inboxFootnote: { flexDirection: "row", alignItems: "center", marginTop: 22, paddingHorizontal: 8 },
  inboxFootnoteIcon: { color: colors.coral, fontSize: 20, marginRight: 10 },
  inboxFootnoteText: { color: colors.muted, fontSize: 10, lineHeight: 15, flex: 1 },
  ownProfile: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: colors.line,
    padding: 14,
    marginBottom: 16,
  },
  ownAvatar: { width: 52, height: 52, borderRadius: 26, backgroundColor: "#EAD5C7", alignItems: "center", justifyContent: "center", marginRight: 12 },
  ownAvatarText: { color: "#72594A", fontSize: 27, fontWeight: "500" },
  editArrow: { color: colors.muted, fontSize: 25, marginLeft: "auto" },
  verifyCard: { backgroundColor: colors.white, borderRadius: 21, borderWidth: 1, borderColor: colors.line, padding: 17 },
  verifyHeading: { flexDirection: "row", alignItems: "center" },
  verifyMark: { width: 34, height: 34, borderRadius: 12, backgroundColor: "#E8F0E9", alignItems: "center", justifyContent: "center" },
  verifyMarkText: { color: colors.green, fontSize: 17, fontWeight: "700" },
  verifyHeadingCopy: { marginLeft: 10 },
  verifyTitle: { color: colors.ink, fontSize: 13, fontWeight: "700" },
  verifySub: { color: colors.muted, fontSize: 10, marginTop: 4 },
  verifyOptions: { flexDirection: "row", gap: 8, marginTop: 18 },
  verifyOption: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 11, borderRadius: 13, borderWidth: 1, borderColor: colors.line, backgroundColor: "#FDFCFA" },
  verifyOptionActive: { backgroundColor: colors.coralLight, borderColor: "#F1C3B8" },
  verifyEmoji: { color: colors.muted, fontSize: 16, marginRight: 6 },
  verifyOptionText: { color: colors.muted, fontSize: 10, fontWeight: "600" },
  verifyOptionTextActive: { color: "#AE5547" },
  uploadButton: { alignItems: "center", backgroundColor: colors.coral, borderRadius: 14, paddingVertical: 13, marginTop: 12 },
  uploadButtonText: { color: colors.white, fontSize: 11, fontWeight: "700" },
  privacyNote: { color: colors.muted, fontSize: 9, lineHeight: 14, textAlign: "center", marginTop: 11 },
  freeCard: { flexDirection: "row", alignItems: "center", backgroundColor: "#F0ECE5", borderRadius: 17, padding: 15, marginTop: 13 },
  freeIcon: { color: colors.coral, fontSize: 22, marginRight: 12 },
  freeCopy: { flex: 1 },
  freeTitle: { color: colors.ink, fontSize: 12, fontWeight: "700" },
  freeSub: { color: colors.muted, fontSize: 10, marginTop: 4 },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 9,
    paddingBottom: 16,
  },
  navItem: { flex: 1, alignItems: "center", justifyContent: "center" },
  navIconWrap: { position: "relative", minWidth: 25, alignItems: "center" },
  navIcon: { color: "#A39E95", fontSize: 22, lineHeight: 24 },
  navIconActive: { color: colors.coral },
  navDot: { position: "absolute", width: 6, height: 6, borderRadius: 3, backgroundColor: colors.coral, right: -5, top: 0 },
  navLabel: { color: "#9B968D", fontSize: 9, marginTop: 4 },
  navLabelActive: { color: colors.coral, fontWeight: "700" },
  matchOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(41,40,36,0.38)", justifyContent: "center", alignItems: "center", padding: 28 },
  matchModal: { width: "100%", backgroundColor: colors.paper, borderRadius: 27, padding: 25, alignItems: "center" },
  modalSparkle: { fontSize: 31, color: colors.coral, marginBottom: 9 },
  modalEyebrow: { color: colors.coral, fontSize: 9, fontWeight: "800", letterSpacing: 1.7 },
  modalTitle: { color: colors.ink, textAlign: "center", fontSize: 26, lineHeight: 31, fontWeight: "700", letterSpacing: -0.7, marginTop: 10 },
  modalBody: { color: colors.muted, textAlign: "center", fontSize: 11, lineHeight: 17, marginTop: 10, maxWidth: 230 },
  modalPrimary: { width: "100%", alignItems: "center", backgroundColor: colors.coral, borderRadius: 15, paddingVertical: 14, marginTop: 21 },
  modalPrimaryText: { color: colors.white, fontSize: 12, fontWeight: "700" },
  modalSecondary: { padding: 12, marginTop: 3 },
  modalSecondaryText: { color: colors.muted, fontSize: 11, fontWeight: "600" },
  pressed: { opacity: 0.78 },
});
