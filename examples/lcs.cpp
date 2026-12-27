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
    string x="AXIOM",y="ATOM";
    int dp[6][5]={};
    for(int i=1;i<=5;++i)
        for(int j=1;j<=4;++j)
            dp[i][j]=x[i-1]==y[j-1] ?
                dp[i-1][j-1]+1 :
                max(dp[i-1][j],dp[i][j-1]);
    cout << dp[5][4];
}
