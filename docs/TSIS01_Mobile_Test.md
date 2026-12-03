# TSIS 01 — Independent mobile feedback

An independent tester opened the portfolio on a phone in a local HTML preview. The student relayed the feedback and supplied screenshot IMG_0715.jpeg.

| Check | Observed result before the fix |
|---|---|
| Open the portfolio on a phone | Pass. The site displayed and the tester reported the mobile layout was fine. |
| Change the language | Pass, as reported by the tester. |
| Navigate to Projects and Contact | Fail. Tapping the links did not scroll to the sections in the local preview. |

## Correction and verification

Internal section links now scroll to the target and move keyboard focus to it. A restricted browser history API does not prevent scrolling. The handler passed 14 JavaScript checks using simulated DOM calls, covering seven links with history access allowed and denied. These checks establish handler behavior only. The student reported that the updated version worked correctly on the phone. The previously reported navigation issue is closed based on this follow-up.
