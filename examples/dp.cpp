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
    vector<int> ways{1,1};
    for(int i=2;i<=6;++i)
        ways.push_back(ways[i-1]+ways[i-2]);
    cout << ways[6];
}
