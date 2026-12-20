-- Kinusaiga page: the second half of the headline in yellow (*words* = yellow).
-- Only changes the headline if it is still the original sentence.
update public.businesses
set headline_vi = 'Tranh vải Kinusaiga – *món quà tặng ý nghĩa cho mọi dịp*'
where slug = 'kinusaiga'
  and headline_vi = 'Tranh vải Kinusaiga – món quà tặng ý nghĩa cho mọi dịp';

update public.businesses
set headline_en = 'Kinusaiga fabric art – *a meaningful gift for every occasion*'
where slug = 'kinusaiga'
  and headline_en = 'Kinusaiga fabric art – a meaningful gift for every occasion';
