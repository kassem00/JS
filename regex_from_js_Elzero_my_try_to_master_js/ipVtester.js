/**
 *  ipV4Checker - checke ipV4 
 *  @text: string to check
 *  return: boolan True if it valid ip v4 else False
 *  Example of use : ipV4Checker("192.168.1.1") it should return true
 */
export default function ipV4Checker(text = "") {
  let regex = /[1-9]{1,3}\.[1-9]{1,3}\.[1-9]{1,3}\.[1-9]{1,3}/g
  if (regex.test(text) === true)
    text.split('.').map((e, i, a) => {
      if (+a[i] > 255 || +a[i] == 0) {
        return false
      }
    });
  else {
    return false;
  }
  return true
}

/**
 *  i don't waht should i say but refine this shit
 */