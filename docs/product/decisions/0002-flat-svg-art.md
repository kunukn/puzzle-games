# 0002 — Art is flat SVG drawn for the app, never emoji

- **Updated:** 2026-12-30

## Context

Pictures carry the games (0001), so they must look the same and be easy to make out on every device, in light and dark.

## Decision

Pictures are flat, minimal 2D SVGs with plain fills: no outlines, no gradients, no emoji.

- **One family:** the animals share the same dark dot eyes, and each sits on its own disc, so it looks the same on light and dark cards.
- **The same amount of detail on every face:** a nose, mouth or beak is one or two flat shapes, with a line or dots at most.
- **An animal with only a face is never one from River Crossing.** They are a penguin, a frog, a bear, a panda, a koala, an octopus, a rabbit and a turtle. In a game an animal has a part to play, such as the fox who eats the hen, so a child shouldn't meet it as themselves too.
- **Animals that eat others look cheeky, not scary:** no steep eyelids and no sharp teeth. Many players are small children. The cat in the rain is the exception (0007): it is a little grumpy, and it still smiles.
- **The wolf has sly amber eyes**, pointed cheeks and a narrow muzzle, so nobody takes it for the dog. Its eyelids slant only a little and its pupils are large; the dog's eyes are round and white.
- **Contrast of at least 3:1** (the WCAG minimum for non-text) for the parts that carry meaning: heads, eyes and noses. Inner ears, cheeks and muzzles are decoration and exempt.
- **Pale disc, mid-tone head, dark eyes.** White heads (panda, rabbit) flip it and get a mid-tone disc.
- **In River Crossing, two of a kind have different markings**, such as a striped cat, one with a patch over an eye and two with a small white triangle, above the nose or on the forehead. The face's shape and the disc stay, so the animal is still the one in the rules. Each kind has at least as many markings as a level has of it. The chicks differ in how their white shell broke: whole, with a tuft of down sticking out, or small and tilted. A patch is irregular and tinted: a round white one looks like a bulging eye. One large triangle from the forehead to the muzzle was too much on the cat and the wolf, and a small grey tuft looked like a droplet.
- **The wolf has six looks:** its mouth is open, half open or closed, it looks ahead or to one side, and it has a white blaze above the nose or not. Two wolves on a level differ in all three. The teeth sit in the dark of the mouth, as white hardly shows on the pale muzzle.
- **The fox has six looks too:** the usual smile, an open mouth or a crooked smile, each with or without a white blaze.
- **The dog has six looks as well:** it smiles, pants or smiles crookedly, its white blaze is straight, leaning or short, it looks ahead or to one side, and some have tan eyebrows or cheeks. Every look keeps the folded ears, a white blaze and the collar with the shield. A blaze that touches the white of an eye makes the eye bulge.
- **The sheep has four looks:** short white curls and a small mouth, the same with brown curls, a parted brown fringe and an open mouth, or a white fringe swept to one side with a smile and rosy cheeks. A brown patch around one eye looked like a black eye.
- **The goat is brown from the front, with long hanging ears, short horns and a beard,** on a pale green disc, so nobody takes it for the white sheep. It has three looks: a white blaze and a smile, a dark tuft with a short blaze and an open mouth, or a cream patch on the forehead and a crooked smile. The two that only differed in how wide the blaze was looked the same when small.
- **A line on a surface is a shape, not a stroke of one thickness.** That goes for stripes, feathers and veins. It narrows to a point where it ends in the open, and where it meets an edge or grows out of something, it starts there at its full width. So the light line on the sparrow's wing is sharp at both ends, its eyebrow is cut off by the forehead, the tabby cat's stripes come down from the top of its head, the owl's eyebrows are sharp at both ends, and the cabbage's veins grow out of the stem.
- **Other lines stay plain strokes.** Legs, horns and tails are thick and round in real life. Mouths and the owl's sleeping eyes have to show when small, and so do lines that stick out into the air, such as whiskers and hair.
- **The hen has three looks:** plain, or with pink or light purple cheeks. Feather marks, and a brown cap with red wattles, were tried and dropped.
- **Their colours differ a little too.** Each scene draws everyone's main colour from a small interval around the usual one: a cat in a lighter grey, a fox in a darker orange, a cow with brown patches. For the captain it is the hat's band, the raincoat or the jacket, though the boat's side hides the jacket. Both ends of an interval keep the 3:1 contrast. The rules, the help and the catalog show the usual colours and markings.
- **The corn has four looks:** its dots are even, mixed in size, set like bricks, or smaller and in one row more. In the first and the last, the middle column sits half a row higher, as straight rows looked too tidy. The third also has a darker right leaf, and the fourth has both leaves darker.
- **The cheese has four looks:** three holes in front and one on top, more and smaller ones, two in front with a shadow inside, or only a medium and a small one in front. The third looks a bit like the first, and the fourth like the second, so they are in an order where those never share a level. Holes cut into the edges looked nibbled.
- **The cabbage is a round head with thin pale veins,** between two outer leaves, on a plum disc, as greens would vanish on the corn's dark green one. A thick stalk made it look like a tree. It has three looks: plain, with a leaf folded over at the top, or with ribs on the outer leaves.
- **River Crossing's captain is a person**, not an animal, so nobody expects the captain to eat the cargo. A hat hides the hair, so it can be a boy or a girl. The clothes follow the weather (0007).
- **River Crossing's rules have one sign:** a warning triangle, for "don't leave these two alone", whether one eats the other or the dog chases the cat. One sign is simpler to learn than two. The arrow shows who does it to whom; the loss shows what happens. On a loss the prey is eaten up, but the cat runs away.
- **River Crossing's dog is a border collie** with a green shield on its collar, the same shield as in the rules, so it looks like it guards the sheep.
- **A heart and an empty seat mean "needs company"**: in the rules, and on the first free seat beside a chick without an animal in the boat. The sail button is grey until an animal takes the seat.
- **A crossed-out paw print means "no other animals"**, beside the skunk in the rules.
- **A crossed-out seat means "not you"**: over every animal that sits with the skunk in the boat, but not over food. The sail button is grey until they get out, or the skunk does. It also crosses out the corn or the cheese beside a chick, but only in a full boat, where it has to make room for an animal. With a free seat it may stay.
- **The skunk has a raised tail**, so nobody takes it for the dog, who is black and white too. It has five looks: its stripe is long or short, it smiles, smiles crookedly or has its mouth open, and it may look to one side. Pink cheeks were too bright on the dark fur.
- **The goose is drawn from the side**, so its long neck shows and nobody takes it for the hen, who is white too. From the front it looked like a platypus. It has six looks: plain, with a brown nape, a rosy cheek or stripes on its neck, or honking with its beak open, with or without the brown nape. Thin lines on the neck looked like scratches.
- **The rooster is drawn from the side too**, brown with a tall comb and green tail feathers, so nobody takes it for the hen. It has six looks: plain with a small amber collar, with larger yellow, orange or tan feathers on the neck, a rosy cheek, or a cream patch behind the cheek, all above the boat's side. Without the collar the plain one's head ran into its body, and a dark brown collar vanished on the darkest coat. A collar together with the rosy cheek or the cream patch looked odd, so those two have none. The larger feathers end just above the wing. A nearly black neck was too dark, and a mint, light blue or light purple one looked like a scarf.
- **Two roosters who quarrel face each other** beside the warning triangle, without the arrow, as neither does it to the other. On a loss one chases the other away; nobody is eaten.
- **The elephant is drawn from the side, calm, with its trunk hanging down.** The boat's side hides the end of the trunk, but not the big ear, the tusk or the start of the trunk. It is as wide as the cow, for its two seats, on a pale disc where the cow's is dark. Its two far legs are a touch darker, so that it looks less flat, and so are the cow's, even less; dark wrinkles on the body looked bad. The two on its trunk are crescents, thick in the middle and sharp at both ends, as two even strokes looked flat. It has seven looks: its big ear is pink, peach or light purple inside, or smaller and floppy, and it may have a tuft of hair, a rosy cheek or both. They are all on the head, above the boat's side. A happy closed eye was left out, as shut eyes mean that the owl sleeps.
- **In snow the elephant wears a beanie**, sometimes with a blanket, or has snow on its back (0007). The hat sits above the eye and leaves the ear free, so its looks still show. The pompom reaches a little above the disc, so the boat's roof hides it on board. It is navy, and the cow's is light blue, orange or pink, so the two aren't dressed alike.
- **The mouse scares the elephant away** with the same sign as the rest: the mouse, the warning triangle with its arrow, and the elephant. On a loss it runs out of the scene, with swinging legs and a small bounce, as it seemed to hover with stiff ones; nobody is eaten.
- **The owl sleeps until two others, or the lion's roar, wake it.** Both eyes are shut the whole game and open only as it is about to fly off, so the picture says the same as the rule. It is a brown owl with ear tufts, as children know it from picture books. Its eyes sit in cream rings, high up, above the boat's side. It has three looks: plain, with a dark peak on its forehead, or with cream eyebrows. It keeps the look, and its brown, asleep, awake and in flight, as its wings are always the same brown.
- **The sparrow is all bird, drawn from the side**, so that it can sit on the back of the cow or the elephant. In the boat it leaves its disc and is about half as large, as with the disc on it would look like a coin. It sinks a little into the back and shows no feet: standing, it had them on the side of the animal, like a figurine on its base. It is light brown on a dark disc, since a darker one vanished on the cow's green (1.1:1). It has three looks: a grey cap, the same with a rosy cheek, or a brown stripe above the eye. All have a sparrow's bib, in the wing's brown and along the throat, as a near-black one below the beak looked like a blob hanging from it. **From the lion it flies,** as a small bird does: off its disc, legs tucked in, pointing up and beating both wings, up and away from the lion. Sliding off on its disc looked as odd as it did for the owl. The hen, the goose and the rooster run.
- **The sparrow on the cow, or on the elephant, is a sign of its own** in the rules, without a warning triangle, as nothing goes wrong. The bird is larger there than in the boat, or nobody would see it.
- **Two paw prints mean "two other animals"**, whoever they are, like the skunk's crossed-out one. In the rules they stand before the warning triangle and the owl with both eyes open. On a loss it flies off: it leaves its disc, spreads two beating wings, and gets smaller on its way up and out of the scene. With its disc on it looked like a coin with wings. It leaves the lion the same way, while the others run: an owl that slid off with its eyes shut looked wrong, and one animal should have one way to leave.
- **Nobody runs backwards.** On a loss, those drawn from the side (the elephant, the rooster and the goose) turn to face the way they run, both the one who flees and the one who comes for it. The sparrow turns too, to fly away from the lion.
- **Two geese share the guard dog's sign:** the fox, the warning triangle and a goose, then the green shield and another goose.
- **River Crossing's sail button shows the game's own boat**, the round hull with the captain, in one colour beside the arrow. It is the same in every weather, without the roof.
- **The app's logo is River Crossing's captain in the boat**, on a wave, as it is the main game and a face draws children in. The tile is deep blue (`#1e3a8a`), and the hull is lighter than in the game so that it shows. The face has 2.7:1 there, just under the minimum: the hat (8.3:1) and the hull (3.3:1) carry the shape, and on a darker navy the tile vanished on the dark page.
- **A faded picture in a dashed ring means "home"**, on levels where the two sides trade places (0005): it waits on the shore where an animal belongs, straight across from where it stands, like the hole of a shape sorter. Both shores have them, faint enough not to clutter: the picture at a quarter of its strength. The ring is the boat's empty seat at half its strength, and the picture has the same looks as the animal it waits for, without its coloured disc, which made the shores look busy. A thin shadow around it keeps the shape of a white animal on grass and snow. The ring is filled with the shore's colour, as a mushroom showed through the wolf's face. Both shores have a flag then, as both are a goal. The "?" help shows two of the level's own before and after the swap, upright like the board, and says what a faded picture is.
- **A green check means "this is fine"**, where a rule is explained: beside a scene that is allowed, next to one with the warning triangle, the heart or the crossed-out seat.

## Alternatives considered

- **Faded pictures on their coloured discs, in a ring twice as strong**, on both shores. Built and replaced on 2026-12-29, as they cluttered the far shore. **At an eighth of their strength** without the disc, tried on 2026-12-30: white animals were hard to see. **Only on the near shore** came next, until 2026-12-30: the owner missed the others.
- **Emoji.** No drawing needed, but every platform renders them differently, and Apple's are glossy 3D.
- **The fox, cat and dog as players' faces**, or a second fox drawn for them. They are in River Crossing, and a fox with another face is still a fox.
- **A pig as a player's face.** In some of the app's languages and cultures it is unclean or an insult.
- **A pale disc for every animal.** The panda's white head reached only 1.12:1 on it.
- **A bear as River Crossing's captain.** Children thought it could eat the animals.
- **A wolf with steep yellow eyes and fangs.** It looked angry, and scary for small children.
- **A wolf with round white eyes.** Friendly, but its eyes and outline were too much like the dog's.
- **A wolf with white cheeks.** It looked like a grey fox.
- **A beak with a ridge, a lower half and a tongue.** Too realistic beside the fox, cat and dog.
- **A pet dog as River Crossing's guard.** It didn't look able to stop a wolf. A German shepherd looks too much like the wolf, and a white mountain dog too much like the sheep.
- **A fork and knife where one eats the other.** It said why, but its thin lines were hard to make out at 16px and looked like a restaurant sign.
- **Only small colour changes** to tell two of a kind apart. Three grey cats still looked the same, and the cat's contrast allows no more.
- **Grey, ginger and cream cats.** They may not match the grey cat in the rules.
- **A closed smile with one tooth** for the wolf. Without dark around it the tooth didn't show, and with it the mouth wasn't closed.
- **Scarves in the colour of a flag** to show who belongs on which shore. Something to work out, where the faded picture simply shows it.
- **Dots or a coloured band on the chick's shell.** They looked like Easter eggs.
- **Collars, bows or bandanas.** They look as if they mean something, as the guard dog's shield does. Winter clothes are the exception: they come and go with the snow, like the captain's (0007).
- **Another disc for each of a kind.** The disc is part of how a child knows the animal.
- **A hue filter over the whole picture** to vary the animals. It would tint the eyes, the teeth and the disc too, and the cat's eyes have no contrast to spare.
- **Other goats:** a white one from the front, with tan horns, was the closest to the sheep, and a whole one from the side had small details and legs that the boat hides. The brown one was picked from three. With long ringed horns it looked like a gazelle, spots made it a fawn, and curled horns would make it a ram.
- **Narrowed whiskers and hair.** The tips of the cat's whiskers faded when small, and the elephant's tuft of hair turned into spikes. A first try at narrowed wrinkles on its trunk hardly showed. The crescents there now are faint when small too, which is fine, as they tell no looks apart.
- **Other elephants:** with its trunk in the air, facing the front like the cow, only its face, a baby with pink cheeks, or a close-up of its head. The calm one was picked from six.
- **An owl whose open eyes warn the child,** one for each other animal beside it, or one when it is about to wake. It looked awake before anyone had been left with it, which confused more than it helped.
- **Other owls:** a barn owl with a heart-shaped face, a snowy owl with amber eyes, a fluffy baby, one on a branch by the moon, or one with a nightcap. The brown one was picked from six.
- **A mouth, a skull or claw marks.** The mouth looked like Pac-Man, the skull is grim for small children, and claws don't suit a hen and corn.
- **Only a "no" sign beside the skunk.** It said that nobody at all may join it, but food may (0005).
- **The skunk, a "no" sign and an empty seat**, side by side like the chick's sign. It can be read as "no skunk in the boat".
- **Lightning or crossed swords.** Lightning also means electricity, and swords look as if both sides fight.
- **Lucide's sailboat on the sail button.** The game's boat has no sail, so it looked like another boat. A hull with waves can look like a bowl, and an arrow rising out of a hull means "upload".
- **Other logos:** the puzzle piece on amber, used until 2026-12-28, said nothing about the games. A white boat in one colour looked generic, a boat without the captain like a sailboat or a bowl, and the river's own light blue hid the hat.

## Consequences

- Every new game needs its own drawings.
- The animal faces are in `AnimalFace.tsx`, which exports `FaceDisc` and `Eyes` for new pictures; the level map's crowns are in `Crown.tsx`.
- River Crossing's colour intervals are in `components/coats.ts`; the markings are in `ItemPicture.tsx`. `/_debug/river-crossing/icons` shows both. A level with more of a kind than it has markings fails a test: draw another.
- The logo is `public/favicon.svg`, also on the landing page. After changing it, run `pnpm icons` and `pnpm social-preview`.
- No test checks contrast. Measure it when adding a picture.
- Interface icons (home, restart, arrows) come from `lucide-react`.
