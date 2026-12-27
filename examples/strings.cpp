#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

int main(){
    string s = "RACECAR";
    int i = 0, j = int(s.size())-1;
    while(i<j && s[i]==s[j]){
        ++i;
        --j;
    }
    cout << boolalpha << (i>=j);
}
